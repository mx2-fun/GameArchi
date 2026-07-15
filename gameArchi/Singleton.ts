//单例基类
export class Singleton<T> {
    private static _ins: any = null;

    public static getIns<T extends Singleton<T>>(this: new () => T): T {
        if (!Singleton._ins) {
            Singleton._ins = new this();
        }
        return Singleton._ins as T;
    }

    public static destroyIns(): void {
        if (this._ins) {
            this._ins.onDestroy();
            this._ins = null;
        }
    }

    protected onDestroy(): void {
        // 子类重写清理逻辑
    }
}