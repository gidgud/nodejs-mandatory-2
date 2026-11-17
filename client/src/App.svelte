<script> 
import { user, authChecked } from "./stores/userStore.js" ;
import { onMount } from "svelte";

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
