export interface MockMessage {
  id: string;
  fromUserId: string;
  text: string;
  timestamp: string;
}

export interface MockConversation {
  id: string;
  partnerId: string;
  partnerName: string;
  lastMessage: string;
  timestamp: string;
  messages: MockMessage[];
}

export const mockConversations: MockConversation[] = [
  {
    id: "c1",
    partnerId: "u2",
    partnerName: "Anna Muster",
    lastMessage: "Passt der Termin?",
    timestamp: "10:32",
    messages: [
      { id: "m1", fromUserId: "u2", text: "Hallo! Ich würde gerne deinen Hund betreuen.", timestamp: "10:28" },
      { id: "m2", fromUserId: "ME", text: "Super, wann hättest du Zeit?", timestamp: "10:30" },
      { id: "m3", fromUserId: "u2", text: "ab Montag wäre ich verfügbar", timestamp: "10:32" },
    ]
  },
  {
    id: "c2",
    partnerId: "u3",
    partnerName: "Max Peter",
    lastMessage: "Danke für die Anfrage!",
    timestamp: "Gestern",
    messages: [
      { id: "m4", fromUserId: "ME", text: "Kannst du meinen Hund nächste Woche betreuen?", timestamp: "Gestern" },
      { id: "m5", fromUserId: "u3", text: "Danke für die Anfrage!", timestamp: "Gestern" },
      { id: "m6", fromUserId: "u3", text: "Ich muss erst in meinem Terminkalender nachsehen", timestamp: "Gestern" },
    ]
  },

  {
    id: "c3",
    partnerId: "u5",
    partnerName: "Hannes Pilava",
    lastMessage: "Mast du gud breis?",
    timestamp: "vor 2 Tagen",
    messages: [
      { id: "m7", fromUserId: "u1", text: "Was lezde breis?", timestamp: "vor 2 Tagen" },
    ]
  }
];