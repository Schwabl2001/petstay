import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Client, type IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const API_BASE = 'http://localhost:8080/api';
const WS_URL = 'http://localhost:8080/ws';

/* ============================================================
 * Types — spiegeln die Backend-DTOs (ChatInboxDTO, MessageDTO)
 * ============================================================ */

export interface ChatInboxItem {
  bookingRequestId: number;
  bookingStatus: string;
  partnerId: number;
  partnerName: string;
  partnerAvatarUrl: string | null;
  listingId: number;
  listingTitle: string;
  listingImageUrl: string | null;
  listingActive: boolean;
  listingClosed: boolean;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
}

export interface ChatMessage {
  messageId: number;
  senderId: number;
  recipientId: number;
  text: string;
  timestamp: string;
  readStatus: boolean;
  bookingRequestId: number;
}

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

interface ChatContextValue {
  /** Konversationsliste — null solange noch nicht geladen. */
  conversations: ChatInboxItem[] | null;
  /** Fehlermeldung, falls das Laden der Inbox fehlgeschlagen ist. */
  inboxError: string | null;
  /** Inbox manuell neu laden (z.B. nach Fehlern). */
  refreshInbox: () => void;
  /** Gemeinsam genutzter STOMP-Client zum Senden — vermeidet eine zweite Verbindung. */
  stompClient: Client | null;
  /** Die zuletzt via WebSocket empfangene Nachricht (jede neue löst einen State-Update aus). */
  lastMessage: ChatMessage | null;
  /** Unread-Count einer Konversation lokal auf 0 setzen (z.B. sobald sie geöffnet/gelesen wurde). */
  markConversationReadLocally: (bookingRequestId: number) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

/** Zugriff auf den Chat-Context — muss innerhalb von <ChatProvider> aufgerufen werden. */
export function useChatContext(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChatContext muss innerhalb von <ChatProvider> verwendet werden');
  }
  return ctx;
}

interface ChatProviderProps {
  /** ID des eingeloggten Users, oder null wenn nicht eingeloggt. */
  userId: number | null;
  children: ReactNode;
}

/**
 * Hält die WebSocket-Verbindung + Inbox-State app-weit am Leben, unabhängig
 * davon, ob gerade die /messages-Seite offen ist. Dadurch funktionieren
 * Unread-Badges und der Tab-Titel auf JEDER Seite der App, nicht nur auf
 * der Chat-Seite selbst.
 */
export function ChatProvider({ userId, children }: ChatProviderProps) {
  const [conversations, setConversations] = useState<ChatInboxItem[] | null>(null);
  const [inboxError, setInboxError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<ChatMessage | null>(null);
  const [stompClient, setStompClient] = useState<Client | null>(null);

  const refreshInbox = () => {
    if (userId == null) return;
    fetch(`${API_BASE}/messages/inbox/${userId}`, { headers: authHeaders() })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setConversations(data);
        setInboxError(null);
      })
      .catch(() => {
        setConversations([]);
        setInboxError('Chats konnten nicht geladen werden.');
      });
  };

  /* ---------- Inbox laden, sobald ein User eingeloggt ist ---------- */
  useEffect(() => {
    if (userId == null) {
      setConversations(null);
      return;
    }
    refreshInbox();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  /* ---------- Eine einzige WebSocket-Verbindung für die ganze App ---------- */
  useEffect(() => {
    if (userId == null) {
      setStompClient(null);
      return;
    }

    const token = localStorage.getItem('token');

    const client = new Client({
      webSocketFactory: () => new SockJS(WS_URL),
      connectHeaders: token ? { Authorization: `Bearer ${token}` } : {},
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe('/user/queue/messages', (frame: IMessage) => {
          const incoming: ChatMessage = JSON.parse(frame.body);
          setLastMessage(incoming);

          setConversations((prev) => {
            if (!prev) return prev;
            return prev
              .map((c) =>
                c.bookingRequestId === incoming.bookingRequestId
                  ? {
                      ...c,
                      lastMessage: incoming.text,
                      lastMessageTimestamp: incoming.timestamp,
                      // Wird von Messages.tsx per markConversationReadLocally wieder auf 0
                      // gesetzt, falls die Konversation gerade offen ist.
                      unreadCount: c.unreadCount + 1,
                    }
                  : c
              )
              .sort(
                (a, b) =>
                  new Date(b.lastMessageTimestamp).getTime() -
                  new Date(a.lastMessageTimestamp).getTime()
              );
          });
        });
      },
    });

    client.activate();
    setStompClient(client);

    return () => {
      client.deactivate();
      setStompClient(null);
    };
  }, [userId]);

  /* ---------- Tab-Titel app-weit aktualisieren ---------- */
  useEffect(() => {
    const baseTitle = 'PetStay';
    const totalUnread = conversations?.reduce((sum, c) => sum + c.unreadCount, 0) ?? 0;
    document.title = totalUnread > 0 ? `(${totalUnread}) ${baseTitle}` : baseTitle;
  }, [conversations]);

  const markConversationReadLocally = (bookingRequestId: number) => {
    setConversations((prev) =>
      prev
        ? prev.map((c) => (c.bookingRequestId === bookingRequestId ? { ...c, unreadCount: 0 } : c))
        : prev
    );
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        inboxError,
        refreshInbox,
        stompClient,
        lastMessage,
        markConversationReadLocally,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}