import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl
  constructor(
    private http: HttpClient,
  ) { }


  getuserdetails() {
    return this.http.get<any>(this.apiUrl + '/user')
  }
  getContactdata() {
    return this.http.get<any>(this.apiUrl + '/contact')
  }
  getSitedata() {
    return this.http.get<any>(this.apiUrl + '/site')
  }
  getproductdata() {
    return this.http.get<any>(this.apiUrl + '/product')
  }

}
