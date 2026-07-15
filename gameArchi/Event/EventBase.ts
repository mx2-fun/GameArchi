export interface IEvent { }

export class BaseEvent implements IEvent { }

//事件类型
export type EventConstructor<T extends IEvent> = new () => T;

//限制事件传参类型
export type EventArgs<T extends IEvent> = Omit<T, '__eventName'>;

