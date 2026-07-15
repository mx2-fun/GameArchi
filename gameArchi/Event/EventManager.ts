// EventManager.ts
import { EventArgs, EventConstructor, IEvent } from "./EventBase";

export interface EventCallback {
    callback: Function;
    target: any;
    once: boolean;
    priority?: number;
}

export class EventManager {
    private _eventMap: Map<EventConstructor<IEvent>, EventCallback[]> = new Map();

    /**
     * 注册事件
     */
    public on<T extends IEvent>(event: EventConstructor<T>, callback: Function, target?: any, priority?: number): void {
        if (!this._eventMap.has(event)) {
            this._eventMap.set(event, []);
        }

        const callbacks = this._eventMap.get(event);
        // 防止重复注册
        if (callbacks.some(cb => cb.callback === callback && cb.target === target)) {
            return;
        }

        callbacks.push({
            callback,
            target: target || null,
            once: false,
            priority: priority || 0,
        });
    }

    /**
     * 注册一次性事件
     */
    public once<T extends IEvent>(event: EventConstructor<T>, callback: Function, target?: any, priority?: number): void {
        if (!this._eventMap.has(event)) {
            this._eventMap.set(event, []);
        }

        this._eventMap.get(event).push({
            callback,
            target: target || null,
            once: true,
            priority: priority || 0,
        });
    }

    /**
     * 取消注册事件
     */
    public off<T extends IEvent>(event: EventConstructor<T>, callback: Function, target?: any): void {
        if (!this._eventMap.has(event)) {
            return;
        }

        const callbacks = this._eventMap.get(event);
        const index = callbacks.findIndex(
            cb => cb.callback === callback && cb.target === target
        );

        if (index !== -1) {
            callbacks.splice(index, 1);
        }

        if (callbacks.length === 0) {
            this._eventMap.delete(event);
        }
    }

    /**
     * 取消目标对象的所有事件
     */
    public targetOff(target: any): void {
        this._eventMap.forEach((callbacks, event) => {
            const filtered = callbacks.filter(cb => cb.target !== target);
            if (filtered.length === 0) {
                this._eventMap.delete(event);
            } else {
                this._eventMap.set(event, filtered);
            }
        });
    }

    /**
     * 触发事件
     */
    public emit<T extends IEvent>(event: EventConstructor<T>, args: EventArgs<T>): void {
        if (!this._eventMap.has(event)) {
            return;
        }

        const callbacks = [...this._eventMap.get(event)];

        for (let i = callbacks.length - 1; i >= 0; i--) {
            const cb = callbacks[i];
            try {
                if (cb.target) {
                    cb.callback.apply(cb.target,[args]);
                } else {
                    cb.callback(args);
                }
            } catch (error) {
                console.error(`EventManager: Error in event ${event}`, error);
            }

            // 移除一次性事件
            if (cb.once) {
                const currentCallbacks = this._eventMap.get(event);
                if (currentCallbacks) {
                    const index = currentCallbacks.indexOf(cb);
                    if (index !== -1) {
                        currentCallbacks.splice(index, 1);
                    }
                }
            }
        }

        // 清理空事件
        if (this._eventMap.get(event)?.length === 0) {
            this._eventMap.delete(event);
        }
    }

    /**
     * 清除所有事件
     */
    public clear(): void {
        this._eventMap.clear();
    }

    protected onDestroy(): void {
        this.clear();
    }
}