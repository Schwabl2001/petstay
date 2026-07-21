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
  conversations: ChatInboxItem[] | null;
  inboxError: string | null;
  refreshInbox: () => void;
  stompClient: Client | null;
  lastMessage: ChatMessage | null;
  markConversationReadLocally: (bookingRequestId: number) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function useChatContext(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChatContext muss innerhalb von <ChatProvider> verwendet werden');
  }
  return ctx;
}

interface ChatProviderProps {
  userId: number | null;
  children: ReactNode;
}


export function ChatProvider({ userId, children }: ChatProviderProps) {
  const [conversations, setConversations] = useState<ChatInboxItem[] | null>(null);
  const [inboxError, setInboxError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<ChatMessage | null>(null);
  const [stompClient, setStompClient] = useState<Client | null>(null);
  const conversationsRef = useRef<ChatInboxItem[] | null>(null);
  conversationsRef.current = conversations;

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

  useEffect(() => {
    if (userId == null) {
      setConversations(null);
      return;
    }
    refreshInbox();
  }, [userId]);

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

          const isKnownConversation = conversationsRef.current?.some(
            (c) => c.bookingRequestId === incoming.bookingRequestId
          );

          if (!isKnownConversation) {
            refreshInbox();
            return;
          }

          setConversations((prev) => {
            if (!prev) return prev;
            return prev
              .map((c) =>
                c.bookingRequestId === incoming.bookingRequestId
                  ? {
                      ...c,
                      lastMessage: incoming.text,
                      lastMessageTimestamp: incoming.timestamp,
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