import { getAuth } from 'firebase/auth';

/**
 * Header mit dem Firebase-ID-Token des angemeldeten Nutzers für Aufrufe der
 * eigenen Server-API. Der Server prüft das Token und ermittelt daraus die Nutzer-ID.
 */
export async function authHeaders(): Promise<Record<string, string>> {
    const user = getAuth().currentUser;
    if (!user) return {};
    return { Authorization: `Bearer ${await user.getIdToken()}` };
}
