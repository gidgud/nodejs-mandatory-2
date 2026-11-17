<script>
  import { user, authChecked } from "./stores/userStore.js";
  import { onMount } from "svelte";
  import { Router, Route, Link } from "svelte-routing";
  import Home from "./pages/Home.svelte";
  import Login from "./pages/Login.svelte";
  import { Toaster } from "svelte-sonner";

  onMount(async () => {
    const response = await fetch("/api/auth/me");
    if (response.ok) {
      const result = await response.json();
      user.set(result.data);
    }
    authChecked.set(true);
  });
</script>

<h1>Site name</h1>

<p>user: {JSON.stringify($user)}, checked: {$authChecked}</p>

<Router>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
  </nav>

  <Route path="/"><Home /></Route>
  <Route path="/login"><Login /></Route>
</Router>

<Toaster />
