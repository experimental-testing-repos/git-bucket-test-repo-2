export interface KitchenTicket {
  ticketId: string;
  table: number;
  items: string[];
  urgent?: boolean;
}

const queue: KitchenTicket[] = [];

export function enqueueTicket(ticket: KitchenTicket): number {
  queue.push(ticket);
  return queue.length;
}

export function nextTicket(): KitchenTicket | undefined {
  return queue.shift();
}
