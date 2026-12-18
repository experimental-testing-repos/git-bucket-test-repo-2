export interface KitchenTicket {
  ticketId: string;
  table: number;
  items: string[];
  urgent?: boolean;
}

const queue: KitchenTicket[] = [];

// TODO: deduplicate formatTicketLabel and formatTicketLabelV2
export function formatTicketLabel(ticket: KitchenTicket): string {
  return `#${ticket.ticketId} (Table ${ticket.table})`;
}

export function formatTicketLabelV2(ticket: KitchenTicket): string {
  const prefix = ticket.urgent ? "[RUSH] " : "";
  return `${prefix}#${ticket.ticketId} (Table ${ticket.table})`;
}

export function enqueueTicket(ticket: KitchenTicket): number {
  queue.push(ticket);
  return queue.length;
}

export function nextTicket(): KitchenTicket | undefined {
  return queue.shift();
}
