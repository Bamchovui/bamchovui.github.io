import { firebaseConfig } from "./firebase-config.js?v=accounts2";

const sdk = "https://www.gstatic.com/firebasejs/13.4.0/";

export function startAccount({ button, status, text, switchProfile, current, merge, apply }) {
  if (!firebaseConfig?.projectId || !firebaseConfig?.apiKey || !firebaseConfig?.authDomain) return;
  button.closest(".account-bar").hidden = false;
  let session;
  let connecting;
  let uid;
  let busy = false;
  let syncing = false;
  let pending = false;
  let firstSync = false;
  let detail = "";
  let timer;

  function render() {
    button.textContent = text(uid ? "signOut" : "signIn");
    button.disabled = busy || (!session && Boolean(connecting));
    status.textContent = detail ? text(detail) : "";
  }

  function queue(delay = 500) {
    if (!uid || !session) return;
    pending = true;
    clearTimeout(timer);
    if (navigator.onLine && !syncing) timer = setTimeout(sync, delay);
  }

  async function sync() {
    if (!uid || !pending || !navigator.onLine || syncing) return;
    const owner = uid;
    syncing = true;
    pending = false;
    try {
      const saved = await session.update(owner, current(), merge);
      if (uid !== owner) return;
      const initial = firstSync;
      firstSync = false;
      apply(saved, initial);
      detail = "";
    } catch {
      if (uid !== owner) return;
      // Progress is already on the device. Retry when the page regains focus
      // or the connection returns.
      detail = "syncLater";
      pending = false;
    } finally {
      syncing = false;
      if (pending) queue();
      render();
    }
  }

  function connect() {
    if (!navigator.onLine) return Promise.reject(new Error("Offline"));
    if (!connecting) connecting = firebaseSession(user => {
      const next = user?.uid;
      if (uid === next && uid) return;
      uid = next;
      pending = false;
      firstSync = Boolean(uid);
      detail = "";
      switchProfile(uid);
      render();
      queue(0);
    }).then(connected => {
      session = connected;
      render();
      queue(0);
      return session;
    }).catch(error => {
      connecting = undefined;
      render();
      throw error;
    });
    render();
    return connecting;
  }

  button.addEventListener("click", async () => {
    busy = true;
    detail = "";
    render();
    try {
      const client = session ?? await connect();
      if (uid) {
        if (pending && !syncing) await sync();
        await client.signOut();
      } else {
        await client.signIn();
      }
    } catch (error) {
      if (!["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(error.code))
        detail = navigator.onLine ? "signInFailed" : "offlineAccount";
    } finally {
      busy = false;
      render();
    }
  });

  function resume() {
    if (navigator.onLine) connect().then(() => queue()).catch(() => {});
  }
  window.addEventListener("online", resume);
  window.addEventListener("offline", render);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) resume();
    else if (pending) {
      clearTimeout(timer);
      void sync();
    }
  });
  render();
  resume();
  return { queue, render };
}

async function firebaseSession(onUserChanged) {
  const [appSdk, authSdk, dbSdk] = await Promise.all([
    import(sdk + "firebase-app.js"),
    import(sdk + "firebase-auth.js"),
    import(sdk + "firebase-firestore-lite.js")
  ]);
  const app = appSdk.initializeApp(firebaseConfig);
  const auth = authSdk.getAuth(app);
  const db = dbSdk.getFirestore(app);
  await auth.authStateReady();
  authSdk.onAuthStateChanged(auth, onUserChanged);
  return {
    signIn: () => authSdk.signInWithPopup(auth, new authSdk.GoogleAuthProvider()),
    signOut: () => authSdk.signOut(auth),
    update(uid, local, merge) {
      const ref = dbSdk.doc(db, "readingProgress", uid);
      return dbSdk.runTransaction(db, async transaction => {
        if (auth.currentUser?.uid !== uid) throw new Error("Account changed");
        const snapshot = await transaction.get(ref);
        if (auth.currentUser?.uid !== uid) throw new Error("Account changed");
        const remote = snapshot.data();
        const progress = merge(local, remote);
        if (!remote || Object.keys(progress).some(key => JSON.stringify(progress[key]) !== JSON.stringify(remote[key])))
          transaction.set(ref, progress);
        return progress;
      });
    }
  };
}
