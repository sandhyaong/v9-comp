import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute } from '@angular/router';
import { AuthService } from './auth.service';


@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private router: Router, private authService: AuthService) { }

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    if(user && user.token) {

      if(user.is_token_expired) {
        
        this.router.navigate(['/auth/lock-screen']);
        return false;

      } else {
        return true;
      }

    } 
    
    else {
      this.router.navigate(['/auth/login']);
      return false;
    }

  }

}