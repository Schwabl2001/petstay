import { useCallback, useEffect, useRef, useState } from 'react';
import { Client, type IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import type { User } from '../types/Index';
import styles from './messages.module.css';

/* ============================================================
 * Types — spiegeln die Backend-DTOs
 * (ChatInboxDTO, MessageDTO in com.petstay.backend.dto.request)
 *
 * WICHTIG: Wenn ihr die DTOs anders benennt/strukturiert als in
 * unserer Absprache, hier anpassen — das Frontend erwartet exakt
 * diese Feldnamen im JSON.
 * ============================================================ */

interface ChatInboxItem {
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
  lastMessageTimestamp: string; // ISO-String (LocalDateTime)
  unreadCount: number;
}

interface ChatMessage {
  messageId: number;
  senderId: number;
  recipientId: number;
  text: string;
  timestamp: string;
  readStatus: boolean;
  bookingRequestId: number;
}

interface MessagesProps {
  /** Wie in MyListings.tsx: kompletter eingeloggter User, id wird intern verwendet. */
  currentUser: User | null;
  /** Basis-URL der REST-API. Wie in MyListings.tsx absolut, kein CRA/Vite-Proxy vorausgesetzt. */
  apiBaseUrl?: string;
  /** WebSocket-Endpoint, passend zu WebSocketConfig.registerStompEndpoints("/ws"). */
  wsUrl?: string;
}

/** Liest den JWT wie in MyListings.tsx aus localStorage und baut den Auth-Header. */
function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/* ============================================================
 * Hilfsfunktionen
 * ============================================================ */

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const diffMin = Math.floor((Date.now() - date.getTime()) / 60000);

  if (diffMin < 1) return 'jetzt';
  if (diffMin < 60) return `vor ${diffMin} Min.`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `vor ${diffH} Std.`;
  const diffDays = Math.floor(diffH / 24);
  if (diffDays === 1) return 'gestern';
  if (diffDays < 7) return `vor ${diffDays} Tagen`;
  return date.toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

function formatMessageTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' });
}

/**
 * Mappt BookingStatus (com.petstay.backend.enums.BookingStatus) auf
 * Anzeige-Text + Badge-Style.
 */
function statusMeta(status: string): { label: string; className: string } {
  switch (status) {
    case 'PENDING':
      return { label: 'Angefragt', className: styles.statusPending };
    case 'ACCEPTED':
      return { label: 'Bestätigt', className: styles.statusAccepted };
    case 'REJECTED':
      return { label: 'Abgelehnt', className: styles.statusDeclined };
    case 'CANCELED':
      return { label: 'Storniert', className: styles.statusDeclined };
    case 'COMPLETED':
      return { label: 'Abgeschlossen', className: styles.statusCompleted };
    default:
      return { label: status, className: styles.statusPending };
  }
}

/* ============================================================
 * Hauptkomponente
 * ============================================================ */

export default function Messages({
  currentUser,
  apiBaseUrl = 'http://localhost:8080/api',
  wsUrl = 'http://localhost:8080/ws',
}: MessagesProps) {
  // Wie in MyListings.tsx: currentUser.id kann string oder number sein, daher Number(...).
  const userId = currentUser ? Number(currentUser.id) : null;

  const [conversations, setConversations] = useState<ChatInboxItem[] | null>(null);
  const [conversationsError, setConversationsError] = useState<string | null>(null);

  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const stompClientRef = useRef<Client | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const selectedBookingRef = useRef<number | null>(null);
  selectedBookingRef.current = selectedBookingId;

  const selectedConversation = conversations?.find(
    (c) => c.bookingRequestId === selectedBookingId
  );

  /* ---------- Inbox laden ---------- */
  const loadInbox = useCallback(async () => {
    if (userId == null) return;
    try {
      const res = await fetch(`${apiBaseUrl}/messages/inbox/${userId}`, {
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error(`Inbox-Request fehlgeschlagen (${res.status})`);
      const data: ChatInboxItem[] = await res.json();
      setConversations(data);
      setConversationsError(null);
    } catch {
      setConversationsError('Chats konnten nicht geladen werden.');
      setConversations([]);
    }
  }, [apiBaseUrl, userId]);

  useEffect(() => {
    if (userId == null) return;
    loadInbox();
  }, [loadInbox, userId]);

  /* ---------- Verlauf laden + als gelesen markieren ---------- */
  useEffect(() => {
    if (selectedBookingId == null || userId == null) return;

    let cancelled = false;
    setMessagesLoading(true);

    fetch(`${apiBaseUrl}/messages/booking/${selectedBookingId}`, {
      headers: authHeaders(),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Verlauf-Request fehlgeschlagen (${res.status})`);
        return res.json();
      })
      .then((data: ChatMessage[]) => {
        if (!cancelled) setMessages(data);
      })
      .catch(() => {
        if (!cancelled) setMessages([]);
      })
      .finally(() => {
        if (!cancelled) setMessagesLoading(false);
      });

    fetch(`${apiBaseUrl}/messages/booking/${selectedBookingId}/read/${userId}`, {
      method: 'PATCH',
      headers: authHeaders(),
    }).then(() => {
      setConversations((prev) =>
        prev
          ? prev.map((c) =>
              c.bookingRequestId === selectedBookingId ? { ...c, unreadCount: 0 } : c
            )
          : prev
      );
    });

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId, apiBaseUrl, userId]);

  /* ---------- WebSocket-Verbindung (einmal pro Mount) ---------- */
  useEffect(() => {
    if (userId == null) return;

    const token = localStorage.getItem('token');

    const client = new Client({
      webSocketFactory: () => new SockJS(wsUrl),
      // ANNAHME: Falls euer WebSocket-Handshake per JWT abgesichert ist,
      // braucht ihr serverseitig einen ChannelInterceptor, der diesen
      // CONNECT-Header ausliest (Spring liest ihn nicht automatisch wie
      // bei normalen HTTP-Requests). Falls /ws aktuell komplett offen ist
      // (kein Interceptor), schadet der Header trotzdem nicht.
      connectHeaders: token ? { Authorization: `Bearer ${token}` } : {},
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe('/user/queue/messages', (frame: IMessage) => {
          const incoming: ChatMessage = JSON.parse(frame.body);

          if (incoming.bookingRequestId === selectedBookingRef.current) {
            setMessages((prev) => [...prev, incoming]);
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
                      unreadCount:
                        incoming.bookingRequestId === selectedBookingRef.current
                          ? c.unreadCount
                          : c.unreadCount + 1,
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
    stompClientRef.current = client;

    return () => {
      client.deactivate();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wsUrl, userId]);

  /* ---------- Auto-Scroll ---------- */
  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ---------- Nachricht senden ---------- */
  const handleSend = () => {
    const text = draft.trim();
    if (!text || !selectedConversation || userId == null || !stompClientRef.current?.connected) return;

    setSending(true);

    // ANNAHME: ChatController.processMessage() erwartet eine Message-Entity;
    // Jackson rekonstruiert die BookingRequest-Relation über die ID.
    // Bitte gegen euren ChatController verifizieren!
    const payload = {
      senderId: userId,
      recipientId: selectedConversation.partnerId,
      text,
      readStatus: false,
      bookingRequest: { bookingRequestId: selectedConversation.bookingRequestId },
    };

    stompClientRef.current.publish({
      destination: '/app/chat',
      body: JSON.stringify(payload),
    });

    // Optimistisches Update: convertAndSendToUser() schickt NUR an den
    // Empfänger — der Absender bekommt seine eigene Nachricht nicht zurück.
    setMessages((prev) => [
      ...prev,
      {
        messageId: -Date.now(), // temporäre ID bis zum nächsten Reload
        senderId: userId,
        recipientId: selectedConversation.partnerId,
        text,
        timestamp: new Date().toISOString(),
        readStatus: false,
        bookingRequestId: selectedConversation.bookingRequestId,
      },
    ]);
    setConversations((prev) =>
      prev
        ? prev.map((c) =>
            c.bookingRequestId === selectedConversation.bookingRequestId
              ? { ...c, lastMessage: text, lastMessageTimestamp: new Date().toISOString() }
              : c
          )
        : prev
    );

    setDraft('');
    setSending(false);
  };

  const handleSelectConversation = (bookingRequestId: number) => {
    setSelectedBookingId(bookingRequestId);
    setMobileShowChat(true);
  };

  /* ============================================================
   * Rendering
   * ============================================================ */

  if (!currentUser) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingState}>Bitte einloggen, um Nachrichten zu sehen.</div>
      </div>
    );
  }

  if (conversations === null) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingState}>Chats werden geladen …</div>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon} aria-hidden="true">
            💬
          </div>
          <h2 className={styles.emptyTitle}>Noch keine Nachrichten</h2>
          <p className={styles.emptyText}>
            Sobald du eine Anfrage stellst oder erhältst, findest du hier den Chat dazu.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* -------- Konversationsliste -------- */}
      <aside
        className={`${styles.sidebar} ${mobileShowChat ? styles.mobileHidden : ''}`}
      >
        <div className={styles.sidebarHeader}>
          <h1 className={styles.sidebarTitle}>Nachrichten</h1>
        </div>

        {conversationsError && <div className={styles.errorBanner}>{conversationsError}</div>}

        <ul className={styles.conversationList}>
          {conversations.map((c) => {
            const status = statusMeta(c.bookingStatus);
            const isActive = c.bookingRequestId === selectedBookingId;
            return (
              <li key={c.bookingRequestId}>
                <button
                  type="button"
                  className={`${styles.conversationItem} ${
                    isActive ? styles.conversationItemActive : ''
                  }`}
                  onClick={() => handleSelectConversation(c.bookingRequestId)}
                >
                  <div className={styles.avatar}>
                    {c.partnerAvatarUrl ? (
                      <img src={c.partnerAvatarUrl} alt="" className={styles.avatarImg} />
                    ) : (
                      <span>{getInitials(c.partnerName)}</span>
                    )}
                  </div>

                  <div className={styles.conversationBody}>
                    <div className={styles.conversationTopRow}>
                      <span className={styles.partnerName}>{c.partnerName}</span>
                      <span className={styles.timestamp}>
                        {formatRelativeTime(c.lastMessageTimestamp)}
                      </span>
                    </div>

                    <div className={styles.listingRow}>
                      {c.listingImageUrl && (
                        <img src={c.listingImageUrl} alt="" className={styles.listingThumb} />
                      )}
                      <span className={styles.listingTitle}>{c.listingTitle}</span>
                      <span className={`${styles.statusBadge} ${status.className}`}>
                        {status.label}
                      </span>
                    </div>

                    <div className={styles.previewRow}>
                      <span className={styles.previewText}>{c.lastMessage}</span>
                      {c.unreadCount > 0 && (
                        <span className={styles.unreadBadge}>{c.unreadCount}</span>
                      )}
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* -------- Chatfenster -------- */}
      <main className={`${styles.chatPane} ${!mobileShowChat ? styles.mobileHidden : ''}`}>
        {!selectedConversation ? (
          <div className={styles.noSelection}>
            <p>Wähle eine Unterhaltung aus, um sie zu öffnen.</p>
          </div>
        ) : (
          <>
            <header className={styles.chatHeader}>
              <button
                type="button"
                className={styles.backButton}
                onClick={() => setMobileShowChat(false)}
                aria-label="Zurück zur Liste"
              >
                ←
              </button>

              <div className={styles.avatar}>
                {selectedConversation.partnerAvatarUrl ? (
                  <img
                    src={selectedConversation.partnerAvatarUrl}
                    alt=""
                    className={styles.avatarImg}
                  />
                ) : (
                  <span>{getInitials(selectedConversation.partnerName)}</span>
                )}
              </div>

              <div>
                <div className={styles.chatHeaderName}>{selectedConversation.partnerName}</div>
                <div className={styles.chatHeaderListing}>
                  {selectedConversation.listingTitle}
                  {selectedConversation.listingClosed && ' · Abgeschlossen'}
                </div>
              </div>
            </header>

            <div className={styles.messageScroll}>
              {messagesLoading ? (
                <div className={styles.loadingState}>Verlauf wird geladen …</div>
              ) : (
                messages.map((m) => {
                  const isOwn = m.senderId === userId;
                  return (
                    <div
                      key={m.messageId}
                      className={`${styles.bubbleRow} ${isOwn ? styles.bubbleRowOwn : ''}`}
                    >
                      <div
                        className={`${styles.bubble} ${
                          isOwn ? styles.bubbleOwn : styles.bubbleOther
                        }`}
                      >
                        <span className={styles.bubbleText}>{m.text}</span>
                        <span className={styles.bubbleTime}>
                          {formatMessageTime(m.timestamp)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={scrollAnchorRef} />
            </div>

            <form
              className={styles.composer}
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <textarea
                className={styles.composerInput}
                placeholder="Nachricht schreiben …"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                rows={1}
              />
              <button type="submit" className={styles.sendButton} disabled={sending || !draft.trim()}>
                Senden
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}