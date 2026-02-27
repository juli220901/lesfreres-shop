<template>
    <AuthFormLayout>
        <div v-if="activeUser" class="account-container">
            <h1>Mein Account</h1>
            <p class="user-email">{{ activeUser.email }}</p>

            <div class="account-actions">
                <button @click="handleSignOut" class="action-button secondary">Abmelden</button>

                <div v-if="!isGoogleUser" class="password-change-section">
                    <button @click="handlePasswordReset" class="action-button">Passwort zurücksetzen</button>
                </div>

                <button @click="handleDeleteAccount" class="action-button delete-button">Account löschen</button>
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
                                <div v-for="(item, index) in order.item" :key="index" class="order-item">
                                    <span class="item-count">{{ item.itemCount || 1 }}x</span>
                                    <span class="item-desc">{{ item.description }}</span>
                                    <span class="item-price">{{ (item.costItem * (item.itemCount || 1)).toFixed(2)
                                        }}€</span>
                                </div>
                            </div>
                            <div class="order-footer">
                                <span class="order-total-label">Gesamtbetrag</span>
                                <span class="order-total-value">{{ calculateOrderTotal(order) }}€</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <p v-if="message" :class="['message', messageType]">{{ message }}</p>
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
    Firestore
} from 'firebase/firestore';
import AuthFormLayout from '~/components/AuthFormLayout.vue';

const router = useRouter();
const auth = getAuth();
const { $firebaseFirestore } = useNuxtApp();
const activeUser = ref<any>(null);
const orders = ref<any[]>([]);
const loadingOrders = ref(false);
const message = ref('');
const messageType = ref('');

const isGoogleUser = computed(() => {
    return activeUser.value?.providerData?.some((p: any) => p.providerId === 'google.com');
});

const handleSignOut = async () => {
    try {
        await signOut(auth);
        router.push('/anmelden');
    } catch (error) {
        console.error('Logout error:', error);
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
        }));
    } catch (error) {
        console.error('Error fetching orders:', error);
    } finally {
        loadingOrders.value = false;
    }
};

const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

const calculateOrderTotal = (order: any) => {
    if (order.paypalDetails?.purchase_units?.[0]?.amount?.value) {
        return order.paypalDetails.purchase_units[0].amount.value;
    }
    // Fallback if paypalDetails is missing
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

onMounted(() => {
    onAuthStateChanged(auth, async (user) => {
        if (user && user.emailVerified) {
            activeUser.value = user;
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

.user-email {
    font-size: 1.1rem;
    color: #666;
    margin-bottom: 30px;
}

.account-actions {
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-width: 300px;
    margin: 0 auto;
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

.order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 15px;
    border-top: 1px dashed #eee;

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
