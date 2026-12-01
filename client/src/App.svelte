<script>
    import { fetchGet, fetchPost } from "./util/fetch.js";
    let emailLogIn = "";
    let passwordLogIn = "";

    let emailSignUp = "";
    let passwordSignUp = "";
    // let passwordSignUpConfirm = "";

    async function logIn() {
        console.log({
            "email": emailLogIn,
            "password": passwordSignUp 
        });
        let user = {
            "email": emailLogIn,
            "password": passwordLogIn 
        }
        const result = await fetchPost("/log-in", user);
        console.log(result);
    }

    async function signUp() {
        console.log({
            "email": emailSignUp,
            "password": passwordSignUp 
        });
        let user = {
            "email": emailSignUp,
            "password": passwordSignUp 
        }
        const result = await fetchPost("/sign-up", user);
        console.log(result);
    }
</script>

<h1>Log in / Sign up (not final)</h1>
<div id="login-box">
    <h3>Log in</h3>
    <label for="email-login">Email</label>
    <input type="text" id="email-login" name="email-login" bind:value={emailLogIn}>
    <label for="password-login">Password</label>
    <input type="password" id="password-login" name="password-login" bind:value={passwordLogIn}>
    <button onclick={logIn}>Log in</button>
</div>
<div id="signup-box">
    <h3>Sign up</h3>
    <label for="email-signup">Email</label>
    <input type="text" id="email-signup" name="email-signup" bind:value={emailSignUp}>
    <label for="password-signup">Password</label>
    <input type="password" id="password-signup" name="password-signup" bind:value={passwordSignUp}>
    <!-- <label for="password-signup-confirm">Confirm Password</label>
    <input type="password" id="password-signup-confirm" name="password-signup-confirm"> -->
    <button onclick={signUp}>Sign up</button>
</div>