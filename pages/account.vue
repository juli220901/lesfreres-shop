<template>
    <AuthFormLayout>
        <div v-if="activeUser" class="account-container">
            <h1>Mein Account</h1>

            <div v-if="username && !isEditingUsername" class="user-profile">
                <p class="user-username">@{{ username }}</p>
                <p class="user-email">{{ activeUser.email }}</p>
                <button class="action-button secondary" @click="startEditingUsername"
                    style="margin-top: 15px; max-width: 200px; margin-left: auto; margin-right: auto; padding: 8px 16px; font-size: 0.9rem;">Benutzername
                    ändern</button>
            </div>
            <div v-else class="username-setup">
                <p v-if="!username" class="user-email">{{ activeUser.email }}</p>
                <div class="setup-box">
                    <h3>Benutzername {{ username ? 'ändern' : 'festlegen' }}</h3>
                    <p v-if="!username" class="setup-desc">Bitte wähle einen eindeutigen Benutzernamen, um Ketten
                        kommentieren und liken zu können.</p>
                    <input class="inputAuth setup-input" type="text" placeholder="Benutzername" v-model="newUsername"
                        @input="checkUsernameAvailability" />
                    <span v-if="usernameMessage"
                        :class="{ 'error': !isUsernameAvailable, 'success': isUsernameAvailable }"
                        class="username-msg">{{ usernameMessage }}</span>
                    <div style="display: flex; gap: 10px; justify-content: center; margin-top: 10px;">
                        <button class="action-button primary" @click="saveUsername"
                            :disabled="!isUsernameAvailable || isSavingUsername">
                            {{ isSavingUsername ? 'Speichern...' : 'Speichern' }}
                        </button>
                        <button v-if="username" class="action-button secondary" @click="cancelEditingUsername"
                            :disabled="isSavingUsername">
                            Abbrechen
                        </button>
                    </div>
                </div>
            </div>

            <div class="account-actions">
                <button @click="handleSignOut" class="action-button secondary">Abmelden</button>

                <div v-if="!isGoogleUser" class="password-change-section">
                    <button @click="handlePasswordReset" class="action-button">Passwort zurücksetzen</button>
                </div>
            </div>

            <!-- Store Credit Section -->
            <div class="store-credit-section" v-if="storeCreditBalance > 0 || loadingStoreCredit">
                <div class="section-header">
                    <h2>Dein Store Credit</h2>
                    <div class="header-line"></div>
                </div>

                <div v-if="loadingStoreCredit" class="loading-state">
                    <p>Lade Store Credit...</p>
                </div>
                <div v-else class="credit-box">
                    <div class="credit-content">
                        <span class="credit-amount">{{ storeCreditBalance.toFixed(2) }}€</span>
                        <p class="credit-desc">Verfügbares Guthaben</p>
                    </div>
                </div>
            </div>

            <!-- Order History Section -->
            <div class="order-history-section">
                <div class="section-header">
                    <h2>Deine Bestellungen</h2>
                    <div class="header-line"></div>
                </div>

                <div v-if="loadingOrders" class="loading-state">
                    <p>Bestellungen werden geladen...</p>
                </div>

                <div v-else-if="orders.length === 0" class="empty-state">
                    <p>Du hast noch keine Bestellungen getätigt.</p>
                </div>

                <div v-else class="orders-list">
                    <div v-for="order in orders" :key="order.id" class="order-card">
                        <div class="order-header">
                            <span class="order-date">{{ formatDate(order.timestamp) }}</span>
                            <span class="order-status" :class="{ 'processed': order.processed === 'yes' }">
                                {{ order.processed === 'yes' ? 'Bearbeitet' : 'In Bearbeitung' }}
                            </span>
                        </div>
                        <div class="order-details">
                            <div class="order-items">
                                <div v-for="(item, index) in order.item" :key="index" class="order-item-container">
                                    <div class="order-item">
                                        <span class="item-count">{{ item.itemCount || 1 }}x</span>
                                        <span class="item-desc">{{ item.description }}</span>
                                        <span class="item-price">{{ (item.costItem * (item.itemCount || 1)).toFixed(2)
                                        }}€</span>
                                    </div>
                                    <div v-if="item.description === 'Personalisierte Kette' && item.allDots"
                                        class="item-actions">
                                        <button class="action-button secondary small-btn"
                                            @click="openShareModal(item)">Ansehen & Posten</button>
                                    </div>
                                </div>
                            </div>
                            <div class="order-footer">
                                <div v-if="order.voucher" class="order-voucher">
                                    <span class="voucher-label">Gutschein ({{ order.voucher }})</span>
                                    <span class="voucher-value" v-if="order.voucherPercent">-{{ order.voucherPercent
                                    }}%</span>
                                    <span class="voucher-value" v-else-if="order.voucherSale">-{{ order.voucherSale
                                    }}€</span>
                                    <span class="voucher-value" v-else>Angewendet</span>
                                </div>
                                <div v-if="order.shipping_cost || (order.stripeDetails?.shipping_cost?.amount_total)"
                                    class="order-shipping">
                                    <span class="shipping-label">Versand</span>
                                    <span class="shipping-value">{{ ((order.shipping_cost ??
                                        (order.stripeDetails?.shipping_cost?.amount_total / 100)) || 0).toFixed(2)
                                        }}€</span>
                                </div>
                                <div class="order-total-row">
                                    <span class="order-total-label">Gesamtbetrag</span>
                                    <span class="order-total-value">{{ calculateOrderTotal(order) }}€</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <p v-if="message" :class="['message', messageType]">{{ message }}</p>

            <div style="margin-top: 50px; text-align: center;">
                <button @click="handleDeleteAccount" class="action-button delete-button"
                    style="background-color: transparent; color: #dc3545; border: 1px solid #dc3545; font-size: 0.9rem;">Account
                    löschen</button>
            </div>

            <Teleport to="body">
                <ShareChainModal v-if="showShareModal" :chainDots="chainToShareDots" :closureType="chainToShareClosure"
                    :username="username" @close="closeShareModal" @success="handleShareSuccess" />
            </Teleport>
        </div>
        <div v-else>
            <p>Lade Account-Informationen...</p>
        </div>
    </AuthFormLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
    getAuth,
    onAuthStateChanged,
    signOut,
    sendPasswordResetEmail,
    deleteUser
} from 'firebase/auth';
import {
    collection,
    query,
    where,
    orderBy,
    getDocs,
    doc,
    getDoc,
    setDoc,
    Firestore
} from 'firebase/firestore';
import AuthFormLayout from '~/components/AuthFormLayout.vue';
import ShareChainModal from '~/components/feed/ShareChainModal.vue';

const router = useRouter();
const { $firebaseFirestore } = useNuxtApp();
let auth: any;
const activeUser = ref<any>(null);
const username = ref<string | null>(null);
const newUsername = ref('');
const isUsernameAvailable = ref(false);
const usernameMessage = ref('');
const isSavingUsername = ref(false);
const isEditingUsername = ref(false);
let usernameCheckTimeout: ReturnType<typeof setTimeout> | null = null;
const orders = ref<any[]>([]);
const loadingOrders = ref(false);
const storeCreditBalance = ref<number>(0);
const loadingStoreCredit = ref(false);
const message = ref('');
const messageType = ref('');

// Share Modal State
const showShareModal = ref(false);
const chainToShareDots = ref([]);
const chainToShareClosure = ref('silver');

const isGoogleUser = computed(() => {
    return activeUser.value?.providerData?.some((p: any) => p.providerId === 'google.com');
});

const checkUsernameAvailability = () => {
    if (usernameCheckTimeout) clearTimeout(usernameCheckTimeout);

    const val = newUsername.value.trim();
    if (val.length < 3) {
        isUsernameAvailable.value = false;
        usernameMessage.value = 'Der Benutzername muss mindestens 3 Zeichen haben.';
        return;
    }

    usernameMessage.value = 'Prüfe...';
    isUsernameAvailable.value = false;

    usernameCheckTimeout = setTimeout(async () => {
        try {
            const db = $firebaseFirestore as Firestore;
            const usersRef = collection(db, 'users');
            const q = query(usersRef, where('username', '==', val.toLowerCase()));
            const snap = await getDocs(q);

            // Allow saving if the found username is their own
            if (snap.empty || (val.toLowerCase() === username.value?.toLowerCase())) {
                isUsernameAvailable.value = true;
                usernameMessage.value = 'Benutzername ist verfügbar.';
            } else {
                isUsernameAvailable.value = false;
                usernameMessage.value = 'Benutzername ist bereits vergeben.';
            }
        } catch (err) {
            console.error('Error checking username', err);
            usernameMessage.value = 'Fehler bei der Prüfung.';
        }
    }, 500);
};

const saveUsername = async () => {
    if (!isUsernameAvailable.value || !activeUser.value) return;

    isSavingUsername.value = true;
    try {
        const db = $firebaseFirestore as Firestore;
        await setDoc(doc(db, 'users', activeUser.value.uid), {
            uid: activeUser.value.uid,
            username: newUsername.value.toLowerCase(),
            displayUsername: newUsername.value,
            createdAt: new Date()
        }, { merge: true }); // Use merge in case the doc already exists from some other flow

        username.value = newUsername.value;
        usernameMessage.value = 'Benutzername erfolgreich gespeichert!';
        messageType.value = 'success';
        isEditingUsername.value = false;
    } catch (err) {
        console.error('Error saving username:', err);
        usernameMessage.value = 'Fehler beim Speichern des Benutzernamens.';
        messageType.value = 'error';
    } finally {
        isSavingUsername.value = false;
    }
};

const startEditingUsername = () => {
    isEditingUsername.value = true;
    newUsername.value = username.value || '';
    isUsernameAvailable.value = false;
    usernameMessage.value = '';
};

const cancelEditingUsername = () => {
    isEditingUsername.value = false;
    newUsername.value = '';
    isUsernameAvailable.value = false;
    usernameMessage.value = '';
};

const fetchUserProfile = async (uid: string) => {
    try {
        const db = $firebaseFirestore as Firestore;
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.displayUsername) {
                username.value = data.displayUsername;
            } else if (data.username) {
                username.value = data.username;
            }
        }
    } catch (error) {
        console.error('Error fetching user profile:', error);
    }
};

const handleSignOut = async () => {
    try {
        await signOut(auth);
        router.push('/anmelden');
    } catch (error) {
        console.error('Logout error:', error);
    }
};

const fetchStoreCredits = async (uid: string) => {
    loadingStoreCredit.value = true;
    try {
        const response: any = await $fetch(`/api/user/store-credits`, { headers: await authHeaders() });
        storeCreditBalance.value = response.balance || 0;
    } catch (error) {
        console.error('Error fetching store credits:', error);
    } finally {
        loadingStoreCredit.value = false;
    }
};

const fetchOrders = async (uid: string) => {
    loadingOrders.value = true;
    try {
        const ordersRef = collection($firebaseFirestore as Firestore, 'orders');
        const q = query(
            ordersRef,
            where('userId', '==', uid),
            orderBy('timestamp', 'desc')
        );
        const querySnapshot = await getDocs(q);
        orders.value = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })).sort((a: any, b: any) => {
            const getMillis = (ts: any) => {
                if (!ts) return 0;
                if (ts.toDate) return ts.toDate().getTime();
                if (ts.seconds) return ts.seconds * 1000;
                return new Date(ts).getTime() || 0;
            };
            return getMillis(b.timestamp) - getMillis(a.timestamp);
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
    } finally {
        loadingOrders.value = false;
    }
};

const formatDate = (dateObj: any) => {
    if (!dateObj) return '';
    let date: Date;
    if (dateObj.toDate) {
        date = dateObj.toDate();
    } else if (dateObj.seconds) {
        date = new Date(dateObj.seconds * 1000);
    } else {
        date = new Date(dateObj);
    }
    return date.toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

const calculateOrderTotal = (order: any) => {
    if (order.stripeDetails?.amount_total) {
        return (order.stripeDetails.amount_total / 100).toFixed(2);
    }
    // Fallback: Summe aus Items berechnen
    const total = order.item?.reduce((acc: number, item: any) => {
        return acc + (item.costItem * (item.itemCount || 1));
    }, 0) || 0;
    return total.toFixed(2);
};

const handlePasswordReset = async () => {
    if (activeUser.value?.email) {
        try {
            await sendPasswordResetEmail(auth, activeUser.value.email);
            message.value = 'E-Mail zum Zurücksetzen des Passworts wurde gesendet.';
            messageType.value = 'success';
        } catch (error: any) {
            console.error('Password reset error:', error);
            message.value = 'Fehler beim Senden der E-Mail.';
            messageType.value = 'error';
        }
    }
};

const handleDeleteAccount = async () => {
    if (confirm('Möchten Sie Ihren Account wirklich unwiderruflich löschen? Alle Ihre Daten gehen dabei verloren.')) {
        try {
            if (auth.currentUser) {
                await deleteUser(auth.currentUser);
                alert('Account wurde erfolgreich gelöscht.');
                router.push('/');
            }
        } catch (error: any) {
            console.error('Delete account error:', error);
            if (error.code === 'auth/requires-recent-login') {
                alert('Bitte melden Sie sich erneut an, um Ihr Konto zu löschen.');
                await signOut(auth);
                router.push('/anmelden');
            } else {
                alert('Fehler beim Löschen des Accounts.');
            }
        }
    }
};

const openShareModal = (item: any) => {
    chainToShareDots.value = item.allDots || [];
    chainToShareClosure.value = item.closureType || 'silver';
    showShareModal.value = true;
};

const closeShareModal = () => {
    showShareModal.value = false;
    chainToShareDots.value = [];
};

const handleShareSuccess = () => {
    closeShareModal();
    message.value = 'Deine Kette wurde erfolgreich auf der Inspiration-Seite gepostet!';
    messageType.value = 'success';
    setTimeout(() => {
        message.value = '';
        messageType.value = '';
    }, 5000);
};

onMounted(() => {
    auth = getAuth();
    onAuthStateChanged(auth, async (user) => {
        if (user && user.emailVerified) {
            activeUser.value = user;
            await fetchUserProfile(user.uid);
            await fetchStoreCredits(user.uid);
            await fetchOrders(user.uid);
        } else {
            if (user && !user.emailVerified) {
                await signOut(auth);
            }
            router.push('/anmelden');
        }
    });
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.account-container {
    text-align: center;
    padding: 20px;
}

.user-profile {
    margin-bottom: 30px;
}

.user-username {
    font-size: 1.4rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 5px;
}

.user-email {
    font-size: 1.1rem;
    color: #666;
    margin-bottom: 30px;
}

.username-setup {
    margin-bottom: 40px;
}

.setup-box {
    background: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: style.$radius-sm;
    padding: 24px;
    max-width: 400px;
    margin: 0 auto;

    h3 {
        margin-top: 0;
        margin-bottom: 10px;
        font-size: 1.2rem;
    }

    .setup-desc {
        font-size: 0.9rem;
        color: #666;
        margin-bottom: 20px;
    }

    .setup-input {
        width: 100%;
        margin-bottom: 8px;
    }
}

.username-msg {
    display: block;
    font-size: 0.85rem;
    margin-bottom: 15px;

    &.error {
        color: #dc3545;
    }

    &.success {
        color: #28a745;
    }
}

.account-actions {
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-width: 300px;
    margin: 0 auto;
}

.store-credit-section {
    margin-top: 60px;
    width: 100%;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    text-align: left;
}

.credit-box {
    background: linear-gradient(135deg, #111, #333);
    border-radius: style.$radius-md;
    padding: 24px;
    color: white;
    box-shadow: style.$shadow-md;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.credit-content {
    display: flex;
    flex-direction: column;
}

.credit-amount {
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 4px 0;
}

.credit-desc {
    color: #ccc;
    margin: 0;
    font-size: 0.9rem;
}

.order-history-section {
    margin-top: 60px;
    width: 100%;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    text-align: left;
}

.section-header {
    margin-bottom: 30px;

    h2 {
        font-size: 24px;
        margin-bottom: 10px;
        color: black;
    }

    .header-line {
        height: 2px;
        background: black;
        width: 50px;
    }
}

.loading-state,
.empty-state {
    padding: 40px;
    text-align: center;
    background: #f9f9f9;
    border-radius: style.$radius-sm;
    color: #666;
}

.orders-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.order-card {
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: style.$radius-sm;
    padding: 20px;
    box-shadow: style.$shadow-sm;
    transition: style.$transition-base;

    &:hover {
        box-shadow: style.$shadow-md;
        transform: translateY(-2px);
    }
}

.order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid #f0f0f0;

    .order-date {
        font-weight: 600;
        font-size: 14px;
        color: #333;
    }

    .order-status {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: bold;
        color: #e67e22;

        &.processed {
            color: #27ae60;
        }
    }
}

.order-items {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 15px;
}

.order-item-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-bottom: 8px;
    border-bottom: 1px dashed #eee;

    &:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }
}

.order-item {
    display: grid;
    grid-template-columns: 40px 1fr 80px;
    font-size: 14px;
    align-items: center;

    .item-count {
        color: #666;
        font-weight: 600;
    }

    .item-desc {
        color: black;
    }

    .item-price {
        text-align: right;
        font-weight: 600;
    }
}

.item-actions {
    display: flex;
    justify-content: flex-start;
    padding-left: 40px;
    /* align with description */
}

.small-btn {
    padding: 6px 12px;
    font-size: 0.8rem;
    max-width: max-content;
}

.order-footer {
    display: flex;
    flex-direction: column;
    padding-top: 15px;
    border-top: 1px dashed #eee;
    gap: 8px;

    .order-voucher {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #e67e22;
        /* Warning/Orange color for voucher */
        font-size: 14px;

        .voucher-label {
            font-weight: 500;
        }

        .voucher-value {
            font-weight: 600;
        }
    }

    .order-shipping {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #666;
        font-size: 14px;

        .shipping-label {
            font-weight: 500;
        }

        .shipping-value {
            font-weight: 600;
        }
    }

    .order-total-row {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .order-total-label {
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #666;
            font-weight: 600;
        }

        .order-total-value {
            font-size: 18px;
            font-weight: bold;
            color: black;
        }
    }
}

.message {
    margin-top: 20px;
    padding: 15px;
    border-radius: style.$radius-sm;
    font-weight: 500;

    &.success {
        background-color: #f6fff6;
        color: #27ae60;
        border: 1px solid #27ae60;
    }

    &.error {
        background-color: #fff5f5;
        color: #dc3545;
        border: 1px solid #dc3545;
    }
}
</style>
