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
import AuthFormLayout from '~/components/AuthFormLayout.vue';

const router = useRouter();
const auth = getAuth();
const activeUser = ref<any>(null);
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

.action-button {
    width: 100%;
    padding: 12px;
    border-radius: 4px;
    border: 1px solid #000;
    background-color: #fff;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: #f0f0f0;
    }
}

.password-change-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 10px 0;

    .inputAuth {
        margin-bottom: 0;
    }
}

.link-button {
    background: none;
    border: none;
    color: #007bff;
    text-decoration: underline;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 5px;
}



.message {
    margin-top: 20px;

    &.success {
        color: green;
    }

    &.error {
        color: red;
    }
}
</style>
