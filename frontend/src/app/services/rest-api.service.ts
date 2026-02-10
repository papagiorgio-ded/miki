import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RestApiService {
  apiUrl = 'http://frontend.localhost/api/';
  tokenKEy = 'authToken';
  isloggedIn = signal(false);
  
  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<any> {
    const res = this.http.post(this.apiUrl + 'auth/login', { username, password }).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem(this.tokenKEy, response.token);
        }
      })
    );
    this.isloggedIn.set(true);
    return res;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKEy);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKEy);
    this.isloggedIn.set(false);
  }

  getProfile(): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.get(this.apiUrl + 'user/profile', { headers });
  }

  getPosts(): Observable<any> {
    return this.http.get<any>(this.apiUrl + 'public/post');
  }

  createPost(content: string): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.post<any>(this.apiUrl + 'post', { content }, { headers });
  }
  deletePost(postId: string): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.delete<any>(this.apiUrl + `post/${postId}`, { headers });
  }

  getComments(postId: number): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.get<any>(this.apiUrl + `comment/` + postId.toString() , { headers }); ;
  }

  createComment(postId: string, content: string): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.post<any>(this.apiUrl + `comment`, { postId, content }, { headers });
  }

  deleteComment(commentId: string): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.delete<any>(this.apiUrl + `comment/${commentId}`, { headers });
  }

  getLikes(postId: number): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.get<any>(this.apiUrl + `like/${postId}` , { headers }); ;
  }

  toggleLike(postId: number): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.post<any>(this.apiUrl + `like/toggle`, {postId}, { headers });
  }

  doILike(postId: number): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders(token ? { 'Authorization': `Bearer ${token}` } : {});
    return this.http.get<any>(this.apiUrl + `like/doilike/${postId}`, { headers });
  }

}