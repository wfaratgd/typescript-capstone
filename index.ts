enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
}

enum HttpStatus {
    OK = 200,
    INTERNAL_SERVER_ERROR = 500,
}

type User = {
    name: string,
    age: number,
    roles: string[],
    createdAt: Date,
    isDeleted: boolean,
}
type HttpRequest<T> = {
    method: HttpMethod,
    host: string,
    path: string,
    body?: T,
    params: any,
}

type HttpResponse<T> = {
    status: HttpStatus,
    body?: T,
}

type HttpErrorResponse = {
    status: HttpStatus,
    error?: string,
}

interface ObserverHandlers<T> {
    next?: (value: T) => void,
    error?: (error: Error) => void,
    complete?: () => void,
}
interface Subscription {
    unsubscribe: () => void;
}
class Observer<T> {
    private handlers: ObserverHandlers<T>;
    private isUnsubscribed: boolean;
    private _unsubscribe?: () => void;

    constructor(handlers: ObserverHandlers<T>) {
        this.handlers = handlers;
        this.isUnsubscribed = false;
    }

    next(value: T) {
        if (this.handlers.next && !this.isUnsubscribed) {
            this.handlers.next(value);
        }
    }

    error(error: Error) {
        if (!this.isUnsubscribed) {
            if (this.handlers.error) {
                this.handlers.error(error);
            }

            this.unsubscribe();
        }
    }

    complete() {
        if (!this.isUnsubscribed) {
            if (this.handlers.complete) {
                this.handlers.complete();
            }

            this.unsubscribe();
        }
    }

    setUnsubscribe(unsubscribe: () => void) {
        this._unsubscribe = unsubscribe;
    }

    unsubscribe() {
        this.isUnsubscribed = true;

        if (this._unsubscribe) {
            this._unsubscribe();
        }
    }
}

class Observable<T> {
    private readonly _subscribe: (observer: Observer<T>) => () => void;
    constructor(subscribe: (observer: Observer<T>) => () => void) {
        this._subscribe = subscribe;
    }

    static from<T>(values: T[]): Observable<T> {
        return new Observable<T>((observer) => {
            values.forEach((value) => observer.next(value));

            observer.complete();

            return () => {
                console.log('unsubscribed');
            };
        });
    }

    subscribe(obs: ObserverHandlers<T>): Subscription {
        const observer = new Observer(obs);

        observer.setUnsubscribe(this._subscribe(observer));

        return ({
            unsubscribe() {
                observer.unsubscribe();
            }
        });
    }
}

const userMock: User = {
    name: 'User Name',
    age: 26,
    roles: [
        'user',
        'admin'
    ],
    createdAt: new Date(),
    isDeleted: false,
};

const requestsMock: HttpRequest<User>[] = [
    {
        method: HttpMethod.POST,
        host: 'service.example',
        path: 'user',
        body: userMock,
        params: {},
    },
    {
        method: HttpMethod.GET,
        host: 'service.example',
        path: 'user',
        params: {
            id: '3f5h67s4s'
        },
    }
];

const handleRequest = (request: HttpRequest<User>): HttpResponse<User> => {
    // handling of request
    return {status: HttpStatus.OK};
};
const handleError = (error: Error): HttpErrorResponse => {
    // handling of error
    return {status: HttpStatus.INTERNAL_SERVER_ERROR};
};

const handleComplete = () => console.log('complete');

const requests$ = Observable.from(requestsMock);

const subscription = requests$.subscribe({
    next: handleRequest,
    error: handleError,
    complete: handleComplete
});

subscription.unsubscribe();
