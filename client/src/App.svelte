<script>
    import { fetchGet, fetchPost } from "./util/fetch.js";
    import { user } from "./stores/usersStores.js";
    let emailLogIn = "";
    let passwordLogIn = "";

    let emailSignUp = "";
    let passwordSignUp = "";
    // let passwordSignUpConfirm = "";

    async function logIn() {
        let userLogIn = {
            "email": emailLogIn,
            "password": passwordLogIn 
        }
        const result = await fetchPost("/log-in", userLogIn);
        console.log(result);
        if(result.user){
            $user = result.user;
            console.log($user);
        }
    }

    async function signUp() {
        let userSignUp = {
            "email": emailSignUp,
            "password": passwordSignUp 
        }
        const result = await fetchPost("/sign-up", userSignUp);
        console.log(result);
        if(result.user){
           $user = result.user;
        }
    }

    async function logOut() {
        const result = await fetchPost("/log-out",);
        $user = null;
        console.log(result, $user);
    }

    async function getUser() {
        const currentUser = await fetchGet("/user");
        console.log(currentUser.data, $user);
        return currentUser.data;
    }
</script>
<nav> 
    <button onclick={logOut}>Log Out</button>
    <button onclick={getUser}>user</button>
</nav>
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
