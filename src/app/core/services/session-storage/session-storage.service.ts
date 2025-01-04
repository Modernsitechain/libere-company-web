import { Injectable } from '@angular/core';
import { SessionStorageKey } from '@core/enums';

@Injectable({
  providedIn: 'root'
})
export class SessionStorageService {
  /**
   * Sets a key in the session storage
   */
  public set(key: SessionStorageKey, value: unknown): void {
    if (value === undefined) {
      sessionStorage.removeItem(key);
    } else {
      sessionStorage.setItem(key, JSON.stringify(value));
    }
  }

  /**
   * Gets a item out of the session storage
   */
  public get<T>(key: SessionStorageKey): T | undefined {
    const value = sessionStorage.getItem(key);

    if (value) {
      switch (value?.toLocaleLowerCase()) {
        case 'true':
          return true as unknown as T;
        case 'false':
          return false as unknown as T;
        default:
          try {
            return JSON.parse(value) as T;
          } catch (e) {
            console.error('Failed to parse session storage value', e);
            return undefined;
          }
      }
    }

    return undefined;
  }

  /**
   * Removes a key from the session storage
   */
  remove(key: SessionStorageKey): void {
    sessionStorage.removeItem(key);
  }

  /**
   * Clears the whole session storage
   */
  clear(): void {
    sessionStorage.clear();
  }
}
