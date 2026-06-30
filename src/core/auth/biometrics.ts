/**
 * Biometric Authentication via WebAuthn (Web Authentication API)
 *
 * Activa el Face ID real en iOS Safari, Touch ID en macOS, Fingerprint en Android Chrome
 * y Windows Hello en Edge/Chrome de escritorio.
 *
 * REQUISITOS PARA PRODUCCIÓN:
 *   - HTTPS obligatorio (funciona en localhost para desarrollo)
 *   - El usuario debe haber registrado su biometría primero (credentials.create)
 *   - El backend debe generar y verificar los challenges
 */

/**
 * Verifica si el dispositivo tiene un autenticador biométrico de plataforma
 * (Face ID, Touch ID, Fingerprint, Windows Hello).
 */
export async function isBiometricAvailable(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!window.PublicKeyCredential) return false;
  try {
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

/**
 * Dispara el diálogo nativo de biometría del dispositivo.
 *
 * @param challenge    - Challenge en base64url generado por tu backend
 *                       TODO: API → GET /auth/biometric/challenge
 * @param credentialId - ID de la credencial registrada para este usuario (base64url)
 *                       TODO: API → Obtener del perfil del usuario en el backend
 *
 * @returns PublicKeyCredential con la assertion para enviar al backend,
 *          o null si el usuario cancela o hay error.
 *          TODO: API → POST /auth/biometric/verify con el credential retornado
 */
export async function requestBiometricAuth(
  challenge: string,
  credentialId?: string,
): Promise<PublicKeyCredential | null> {
  try {
    const challengeBuffer = Uint8Array.from(atob(challenge), (c) => c.charCodeAt(0));

    const allowCredentials: PublicKeyCredentialDescriptor[] = credentialId
      ? [
          {
            id: Uint8Array.from(atob(credentialId), (c) => c.charCodeAt(0)),
            type: 'public-key',
            transports: ['internal'],
          },
        ]
      : [];

    const credential = (await navigator.credentials.get({
      publicKey: {
        challenge: challengeBuffer,
        timeout: 60000,
        userVerification: 'required',
        allowCredentials,
        rpId: window.location.hostname,
      },
    })) as PublicKeyCredential | null;

    return credential;
  } catch (error) {
    // NotAllowedError → usuario canceló o timeout
    // InvalidStateError → no hay credenciales registradas para este usuario
    console.error('[WebAuthn] requestBiometricAuth error:', error);
    return null;
  }
}
