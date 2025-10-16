import { uuid } from '../utils/uuid'

export function seedChats() {
  return [
    { id: uuid(), title: 'Caminata al cerro Los Gigantes' },
    { id: uuid(), title: 'Clase de cocina italiana' },
    { id: uuid(), title: 'Visita al santuario de Luján' },
  ]
}

export function createChatFromText(text) {
  return { id: uuid(), title: text?.slice(0, 50) || 'Nuevo chat' }
}
