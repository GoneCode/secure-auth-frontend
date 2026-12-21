import { Injectable, Service } from '@angular/core';

@Injectable({
    providedIn:'root'})
export class User {

    getUserName():string{
        return 'john';
    }

    getUserEmail(): string{
        return 'john@gmail.com'
    }

    getWelcomeMessage(): string {
        return 'Welcome to SecureAuth!';
    }

    getUserRole(): string {
        return 'ADMIN';
    }
}
