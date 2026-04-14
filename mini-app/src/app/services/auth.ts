import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly AUTH_KEY = 'isAuthenticated';
  private readonly USER_KEY= 'username';

  constructor() {}

  login(username:string , password:string): boolean {
    if (username === "master@lemoncode.net" && password === "12345678") {
      localStorage.setItem(this.AUTH_KEY, 'true');
      localStorage.setItem(this.USER_KEY, username);
      return true;
    }else{
      return false;
    }
  }

  logout():void{
    localStorage.removeItem(this.AUTH_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  isLogged():boolean{
    return localStorage.getItem(this.AUTH_KEY) === 'true';
  }

  getUsername():string{
    return localStorage.getItem(this.USER_KEY) || '';
  }


}
