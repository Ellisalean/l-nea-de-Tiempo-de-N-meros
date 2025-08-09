
export enum EventCategory {
  Censo = 'Censo y Organización',
  Leyes = 'Leyes y Rituales',
  Viaje = 'Viaje y Queja',
  Rebelion = 'Rebelión y Juicio',
  Conquista = 'Conquista y Asentamiento',
}

export interface TimelineEvent {
  title: string;
  chapters: string;
  description: string;
  location: string;
  category: EventCategory;
}
