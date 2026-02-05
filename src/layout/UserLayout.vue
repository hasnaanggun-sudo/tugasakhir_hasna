<template>
    <div class="w-full min-h-screen flex flex-col">
        <Navbar />
        <div class="bg-gray-100 flex-1 overflow-auto p-4">
            <slot />
        </div>
    </div>
</template>

<script>
export default {
    name: 'UserLayout',
};
</script>