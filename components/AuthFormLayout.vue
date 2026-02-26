<template>
  <div class="auth-container">
    <div class="auth-content">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '~/style.scss' as style;

.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 75vh;
  padding: 40px 20px;
  box-sizing: border-box;
}

.auth-content {
  text-align: center;
  width: 100%;
  max-width: 400px;

  :deep(.inputAuth) {
    width: 100%;
    max-width: 350px;
    padding: 12px 16px;
    margin: 10px 0;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: style.$radius-sm;
    box-sizing: border-box;
    font-family: inherit;
    font-size: 16px;
    transition: style.$transition-base;

    &:focus {
      outline: none;
      border-color: black;
      box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.05);
    }
  }

  :deep(button),
  :deep(.action-button) {
    width: 100%;
    max-width: 350px;
    padding: 12px 24px;
    margin: 10px 0;
    font-family: inherit;
    font-size: 16px;
    font-weight: 600;
    border-radius: style.$radius-sm;
    cursor: pointer;
    transition: style.$transition-base;
    display: inline-block;
    box-sizing: border-box;

    // Default / Primary style (matches 'In den Warenkorb')
    background-color: black;
    color: white;
    border: none;

    &:hover {
      background-color: #333;
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }

    // Secondary style (matches 'Speichern')
    &.secondary,
    &.google-btn,
    &.link-button {
      background-color: white;
      color: black;
      border: 1px solid black;

      &:hover {
        background-color: #f5f5f5;
      }
    }

    &.delete-button {
      color: #dc3545;
      border-color: #dc3545;
      background-color: white;

      &:hover {
        background-color: #fff5f5;
      }
    }
  }

  :deep(.auth-links) {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;

    .link-button,
    .register-link {
      color: #666;
      font-size: 14px;

      &:hover {
        color: black;
        text-decoration: underline;
      }
    }
  }

  :deep(.error-message),
  :deep(.error) {
    color: #dc3545;
    font-size: 0.9rem;
    margin-top: 10px;
    margin-bottom: 10px;
    font-weight: 500;
  }
}
</style>
