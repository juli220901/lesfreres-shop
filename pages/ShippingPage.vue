<template>
    <div>
        <title>Shipping</title>
        <div class="container">
            <h1>Shipping</h1>
            <p style="margin-top: 10%;">All packages are shipped from Villingen-Schwenningen, Germany. Shipping costs
                will be determined at
                checkout.
            </p>
            <p>As soon as your items has been shipped, you’ll be notified by e-mail.
            </p>
            <p style="text-decoration: underline; font-weight: bold; margin-top: 30px;">Estimated
                Delivery Times:
            </p>
            <div class="table">
                <ul>
                    <li>Germany</li>
                    <li>Switzerland</li>
                    <li>Austria</li>
                </ul>
                <ul>
                    <li>3-4 Days</li>
                    <li>4-5 Days</li>
                    <li>5 Days</li>

                </ul>
            </div>
            <p style="margin-top: 10%;">CustomeKetten is not responsible for any additional costs of such kind. <br>
                Also, we do not cover the
                shipping costs for returns that are the result of unpaid tax/customs fees.

            </p>
            <p></p>
        </div>
    </div>
</template>

<style scoped lang="scss">
@import '~/style.scss';

.table {
    display: flex;
    /* Aktiviert Flexbox */
    flex-direction: row;
    /* Legt die Hauptachse horizontal */
}

ul {
    list-style-type: none;
}

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
}

h1 {
    text-align: center;
}

h2 {
    color: black;
}

p {
    text-align: justify;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}
</style>