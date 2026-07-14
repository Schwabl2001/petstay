import { useEffect, useRef, useState } from 'react';
import type { User } from '../types/Index';
import { useChatContext, type ChatMessage } from '../context/ChatContext';
import styles from './messages.module.css';

const API_BASE = 'http://localhost:8080/api';

interface MessagesProps {
  currentUser: User | null;
}

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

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


export default function Messages({ currentUser }: MessagesProps) {
  const userId = currentUser ? Number(currentUser.id) : null;

  const { conversations, inboxError, stompClient, lastMessage, markConversationReadLocally } =
    useChatContext();

  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const selectedBookingRef = useRef<number | null>(null);
  selectedBookingRef.current = selectedBookingId;

  const selectedConversation = conversations?.find(
    (c) => c.bookingRequestId === selectedBookingId
  );

  useEffect(() => {
    if (selectedBookingId == null || userId == null) return;

    let cancelled = false;
    setMessagesLoading(true);

    fetch(`${API_BASE}/messages/booking/${selectedBookingId}`, {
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

    fetch(`${API_BASE}/messages/booking/${selectedBookingId}/read/${userId}`, {
      method: 'PATCH',
      headers: authHeaders(),
    }).then(() => {
      markConversationReadLocally(selectedBookingId);
    });

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId, userId]);

  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.bookingRequestId !== selectedBookingRef.current) return;

    setMessages((prev) => {
      if (prev.some((m) => m.messageId === lastMessage.messageId)) return prev;
      return [...prev, lastMessage];
    });

    if (userId != null) {
      fetch(`${API_BASE}/messages/booking/${lastMessage.bookingRequestId}/read/${userId}`, {
        method: 'PATCH',
        headers: authHeaders(),
      })
        .then(() => markConversationReadLocally(lastMessage.bookingRequestId))
        .catch(() => {
        });
    }
  }, [lastMessage]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const text = draft.trim();
    if (!text || !selectedConversation || userId == null || !stompClient?.connected) return;

    setSending(true);

    const payload = {
      senderId: userId,
      recipientId: selectedConversation.partnerId,
      text,
      readStatus: false,
      bookingRequestId: selectedConversation.bookingRequestId,
    };

    stompClient.publish({
      destination: '/app/chat',
      body: JSON.stringify(payload),
    });

    setMessages((prev) => [
      ...prev,
      {
        messageId: -Date.now(), 
        senderId: userId,
        recipientId: selectedConversation.partnerId,
        text,
        timestamp: new Date().toISOString(),
        readStatus: false,
        bookingRequestId: selectedConversation.bookingRequestId,
      },
    ]);

    setDraft('');
    setSending(false);
  };

  const handleSelectConversation = (bookingRequestId: number) => {
    setSelectedBookingId(bookingRequestId);
    setMobileShowChat(true);
  };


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
      <aside
        className={`${styles.sidebar} ${mobileShowChat ? styles.mobileHidden : ''}`}
      >
        <div className={styles.sidebarHeader}>
          <h1 className={styles.sidebarTitle}>Nachrichten</h1>
        </div>

        {inboxError && <div className={styles.errorBanner}>{inboxError}</div>}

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
                      <span
                        className={`${styles.partnerName} ${
                          c.unreadCount > 0 ? styles.textUnread : ''
                        }`}
                      >
                        {c.partnerName}
                      </span>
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
                      <span
                        className={`${styles.previewText} ${
                          c.unreadCount > 0 ? styles.textUnread : ''
                        }`}
                      >
                        {c.lastMessage}
                      </span>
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