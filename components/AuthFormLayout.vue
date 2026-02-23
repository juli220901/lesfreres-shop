<template>
  <div class="auth-container">
    <div class="auth-content">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 75vh;
  padding: 20px;
  box-sizing: border-box;
}

.auth-content {
  text-align: center;
  width: 100%;
  max-width: 400px;
  
  :deep(.inputAuth) {
    width: 100%;
    max-width: 350px;
    padding: 10px;
    margin: 10px 0;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-sizing: border-box;
  }
  
  :deep(button) {
    width: 100%;
    max-width: 350px;
    padding: 10px;
    margin: 10px 0;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    
    &:hover {
      background-color: #0056b3;
    }
  }

  :deep(.error-message), :deep(.error) {
    color: red;
    font-size: 0.9rem;
    margin-top: 10px;
    margin-bottom: 10px;
  }
}
</style>
