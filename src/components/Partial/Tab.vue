<template>
    <div class="flex-1 flex items-center justify-center cursor-pointer p-1" 
        :class="active ? 'border border-black rounded-full shadow-xl bg-white' : ''"
    >
       <p class="text-xs font-semibold">
         {{ label }}
       </p>
    </div>
</template>
<script>
export default {
    name: 'Tab',
    props: {
        label: {
            type: String,
            required: true,
        },
        active: {
            type: Boolean,
            default: false,
        },
    },
};
</script>