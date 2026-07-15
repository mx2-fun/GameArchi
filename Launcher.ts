import { _decorator, Component, Node } from 'cc';
import { EventManager } from './gameArchi/Event/EventManager';
import { BaseEvent, EventArgs } from './gameArchi/Event/EventBase';
const { ccclass, property } = _decorator;

export class EventOnStartGame extends BaseEvent {
    name: string;
    score: number;
}

@ccclass('Launcher')
export class Launcher extends Component {
    start() {
        let EventMgr = new EventManager();
    }

    update(deltaTime: number) {

    }
}



