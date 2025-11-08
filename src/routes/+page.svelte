<script lang="ts">
	import { Chat } from '@ai-sdk/svelte';
	let input = $state('');
	const chat = $state(new Chat({}));

	const handleSubmit = (e: SubmitEvent) => {
		e.preventDefault();
		chat.sendMessage({ text: input });
		input = '';
	};
</script>

<main>
	<ul>
		{#each chat.messages as message, messageIdx (messageIdx)}
			<li>
				<div>
					{message.role}
				</div>
				<div>
					{#each message.parts as part, idx (idx)}
						{#if part.type === 'text'}
							{part.text}
						{/if}
					{/each}
				</div>
			</li>
		{/each}
	</ul>
	<form onsubmit={handleSubmit}>
		<input bind:value={input} />
		<button>send</button>
	</form>
</main>
