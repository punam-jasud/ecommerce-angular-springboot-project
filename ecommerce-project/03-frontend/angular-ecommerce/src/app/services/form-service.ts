import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { Country } from '../common/country';
import { State } from '../common/state';

@Injectable({
  providedIn: 'root',
})
export class FormService {


  private countriesUrl = "http://localhost:8080/api/countries";
  private statesUrl = "http://localhost:8080/api/states";

  constructor(private httpClient: HttpClient) {}

  getCreditCardMonths(startMonth: number): Observable<number[]> {

    let months: number[] = [];
    for(let month = startMonth; month <= 12; month++) {
      months.push(month);
    }

    return of(months);

  }

  getCreditCardYears(): Observable<number[]> {

    let years: number[] = [];

    const startYear = new Date().getFullYear();
    const endYear = startYear + 10;

    for(let year = startYear; year <= endYear; year++) {
      years.push(year);
    }

    return of(years);

  }

  getCountries(): Observable<Country[]> {
    return this.httpClient.get<GetResponseCountries>(this.countriesUrl).pipe(
      map(response => response._embedded.countries
    ));
  }

  getStates(theCountryCode: string): Observable<State[]> {
    
    const searchStateUrl = `${this.statesUrl}/search/findByCountryCode?code=${theCountryCode}`;

    return this.httpClient.get<GetResponseStates>(searchStateUrl).pipe(
      map(response => response._embedded.states
    ));
  }

}

interface GetResponseCountries {

  _embedded: {
    countries: Country[];
  }

}

interface GetResponseStates {

  _embedded: {
    states: State[];
  }
  
}
