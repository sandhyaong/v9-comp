import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, catchError } from 'rxjs/operators';
import { throwError } from "rxjs";

// services
import { AuthService } from './auth.service';
import { LocationDto } from '../models/common/Location';
import { HttpClient, HttpHeaders } from '@angular/common/http';



@Injectable()
export class HttpService {

  constructor(
    private router: Router,
    private authService: AuthService,
    private _httpClient: HttpClient
  ) {
  }


  setTokenExpiriation(isExpire: boolean) {
    let user = JSON.parse(localStorage.getItem('carnival_user'));
    user.is_token_expired = isExpire;
    localStorage.setItem('carnival_user', JSON.stringify(user));
    this.router.navigate(['/auth/lock-screen']);
  }

  prepareRequestHeaders(containFiles: boolean = false, isExternal: boolean = false) {
    let headers: HttpHeaders = new HttpHeaders();
  
    if (!isExternal) {
      if (containFiles) {
        headers = headers.append('Accept', 'application/json'); // to accept file
      } else {
        headers = headers.append('Content-Type', 'application/json');
      }
    }
  
    const user = JSON.parse(localStorage.getItem('carnival_user'));
  
    if (user && user.token && !isExternal) {
      headers = headers.append('Authorization', user.token);
    }
  
    return headers;
  }
  

  prepareRequestHeaders2(containFiles: boolean = false, isExternal: boolean = false) {
    let headers:HttpHeaders = new HttpHeaders();

    if(!isExternal) {

      if(containFiles)
      headers = headers.append('Accept', 'application/json'); // to accept file
      else
      headers = headers.append('Content-Type', 'application/json');

    }

    const user = JSON.parse(localStorage.getItem('carnival_user'));

    if (user && user.token && !isExternal) {
      headers = headers.append('Authorization', user.token);
    }

    return headers;
  }

  appendCompanyId(url: string, isExternal: boolean = false) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    if(!isExternal && user && user.company && user.company.id) {

      if(url.includes('?')) {
        if(!url.includes('loggedInCompanyId')) {
          url += `&loggedInCompanyId=${user.company.id}`;
        }
      }
        
      else {
        url += `?loggedInCompanyId=${user.company.id}`;
      }
      
    }

    return url;
  }

  // GET request
  GET(url, containFiles: boolean = false, isExternal: boolean = false) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));

    url = this.appendCompanyId(url, isExternal);

    return this._httpClient.get(url, { headers: this.prepareRequestHeaders(containFiles, isExternal) })
      .pipe(
        map((res:any) => res.json()),
        catchError(err => {
          if (err.status <= 400 || err.status === 500) {
            // return _throw(new Error(String(err.status) + ' ' + err.statusText));
            let errSTR = JSON.stringify(err);
            let errJSON = JSON.parse(errSTR);
            return throwError(errJSON._body);
          } else if (err.status === 401) { // 401 (not authorized)
            user && user.token ? this.setTokenExpiriation(true) : this.authService.logout();
          } else if (err.status === 403) { // 403 (Forbidden)
            this.router.navigate(['/security/forbidden-page']);
          }
        })
      )

  }


  // POST request
  POST(url, data=null, containFiles: boolean = false, isExternal: boolean = false) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    url = this.appendCompanyId(url, isExternal);

    let finalData;
    if(containFiles) {
      finalData = data;
    } else {
      finalData =  data ? JSON.stringify(data) : {};
    }

    return this._httpClient.post(url, finalData, { headers: this.prepareRequestHeaders(containFiles, isExternal) })
      .pipe(
        map((res:any) => JSON.parse(JSON.stringify(res)),
        catchError(err => {
          if (err.status <= 400 || err.status === 500) {
            let errSTR = JSON.stringify(err);
            let errJSON = JSON.parse(errSTR);
            return throwError(errJSON._body);
          } else if (err.status === 401) { // 401 (not authorized)
            user && user.token ? this.setTokenExpiriation(true) : this.authService.logout();
          } else if (err.status === 403) { // 403 (Forbidden)
            this.router.navigate(['/security/forbidden-page']);
          }

        })
      ))

  }


  // PUT request
  PUT(url, data=null, containFiles: boolean = false, isExternal: boolean = false) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    url = this.appendCompanyId(url, isExternal);

    let finalData;

    if(containFiles) {
      finalData = data;
    } else {
      finalData =  data ? JSON.stringify(data) : {};
    }


    return this._httpClient.put(url, finalData, { headers: this.prepareRequestHeaders(containFiles, isExternal) })
      .pipe(
        map((res:any) => res.json()),
        catchError(err => {
          if (err.status <= 400 || err.status === 500) {
            // return _throw(new Error(String(err.status) + ' ' + err.statusText));
            let errSTR = JSON.stringify(err);
            let errJSON = JSON.parse(errSTR);
            return throwError(errJSON._body);
          } else if (err.status === 401) { // 401 (not authorized)
            user && user.token ? this.setTokenExpiriation(true) : this.authService.logout();
          } else if (err.status === 403) { // 403 (Forbidden)
            this.router.navigate(['/security/forbidden-page']);
          }
        })
      )

  }


  // DELETE request
  DELETE(url: string, data=null) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    url = this.appendCompanyId(url);
const options = { headers: this.prepareRequestHeaders(), body: JSON.stringify(data) }
    return this._httpClient.delete(url,options )
      .pipe(
        map((res:any) => res.json()),
        catchError(err => {
          if (err.status <= 400 || err.status === 500) {
            // return _throw(new Error(String(err.status) + ' ' + err.statusText));
            let errSTR = JSON.stringify(err);
            let errJSON = JSON.parse(errSTR);
            return throwError(errJSON._body);
          } else if (err.status === 401) { // 401 (not authorized)
            user && user.token ? this.setTokenExpiriation(true) : this.authService.logout();
          } else if (err.status === 403) { // 403 (Forbidden)
            this.router.navigate(['/security/forbidden-page']);
          }
        })
      )

  }


  // Get Location info
  async GetLocationInfo() {

    if(localStorage.getItem('locationDto')) {
      return JSON.parse(localStorage.getItem('locationDto'));
    }


    // https://medium.com/@ipdata_co/what-is-the-best-commercial-ip-geolocation-api-d8195cda7027
    // const url = 'https://api.ipdata.co/?api-key=test';
    // const url = 'http://api.ipstack.com/197.39.65.31?access_key=07f7e996de19dfced1d3ef6d55addd0c';
    const url = 'https://ipapi.co/json/';


    let locationDto: LocationDto = new LocationDto();
    let res = await this._httpClient.get(url).toPromise();
    if(res) {
      let data = JSON.parse(JSON.stringify(res));
      locationDto.IP = data.ip;
      locationDto.city = data.city;
      locationDto.countryName = data.country_name;
      locationDto.countryCode = data.country_code || data.country;
      locationDto.continentName = data.continent_name;
      locationDto.continentCode = data.continent_code;
      locationDto.callingCode = data.calling_code;
      locationDto.flag = data.flag;
      locationDto.latitude = data.latitude ? data.latitude : 0;
      locationDto.longitude = data.longitude ? data.longitude : 0;
      locationDto.postal = data.postal ? data.postal : null;
      locationDto.region = data.region;
      locationDto.regionCode = data.region_code;
      // locationDto.ASN = data.asn && data.asn.asn? data.asn.asn : null; // ipdata
      locationDto.ASN = data.asn ? data.asn : null; // ipapi
      locationDto.RTL = data.languages && data.languages.rtl ? data.languages.rtl : false;
    }

    // set in local storage
    localStorage.setItem('locationDto', JSON.stringify(locationDto));

    return locationDto;
  }


  // Get Location info
  async GetCurrentTime() {

    // const url = 'https://api.timezonedb.com/v2.1/get-time-zone?key=YTCIS5WPHW5Z&format=json&by=zone&zone=Africa/Cairo';
    // const url = 'http://worldtimeapi.org/api/ip';
    const url = 'https://script.googleusercontent.com/macros/echo?user_content_key=pSSiY171tKcI8iyd-a81k_uWZGfziedpnhiXCCHb1McSFbwIC7_nrN6PjJYwJo2wCuDAbz_DmyBUh8tAoWWa2a1w-awrV3xcm5_BxDlH2jW0nuo2oDemN9CCS2h10ox_1xSncGQajx_ryfhECjZEnJ9GRkcRevgjTvo8Dc32iw_BLJPcPfRdVKhJT5HNzQuXEeN3QFwl2n0M6ZmO-h7C6eIqWsDnSrEd&lib=MwxUjRcLr2qLlnVOLh12wSNkqcO1Ikdrk';

    let time: number;
    let res = await this._httpClient.get(url).toPromise();
    if(res) {
      let time = JSON.parse(JSON.stringify(res));
    }
    return time;
  }

  ExportToExcel(url: string) {

    const user = JSON.parse(localStorage.getItem('carnival_user'));
    url = this.appendCompanyId(url);

    return this._httpClient.post(url,'', { headers:this.prepareRequestHeaders2(), responseType: 'blob'})
          .pipe(
            catchError(err => {
              if (err.status <= 400 || err.status === 500) {
                // return _throw(new Error(String(err.status) + ' ' + err.statusText));
                let errSTR = JSON.stringify(err);
                let errJSON = JSON.parse(errSTR);
                return throwError(errJSON._body);
              } else if (err.status === 401) { // 401 (not authorized)
                user && user.token ? this.setTokenExpiriation(true) : this.authService.logout();
              } else if (err.status === 403) { // 403 (Forbidden)
                this.router.navigate(['/security/forbidden-page']);
              }
            })
          );
  }


}