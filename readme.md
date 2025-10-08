# TypeScript Essentials Capstone Challenge

The `index.ts` file contains the solution.

To completely cover the code with types, I created:
1. Types:
    - `User`
    - `HttpErrorResponse`
2. Interfaces
    - `ObserverHandlers<T>`
    - `Subscription`
3. Classes
    - Added generic type `<T>` to the `Observable` and `Observer` classes.
4. Enums
    - `HttpMethod`
    - `HttpStatus`
5. Generics
    - `HttpRequest<T>`
    - `HttpResponse<T>`

Thanks to that we have a working RxJS Observable that can infer types from the passed argument to the .from() method.