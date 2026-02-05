<template>
    <div class="p-3 bg-white border border-gray-200 rounded-md shadow-xl w-full space-y-6">
        <div>
            <p class="text-xl font-semibold">
                {{ title }}
            </p>
            <p class="text-xs font-semibold text-gray-300">
                {{ $formatIdr(price) }}
            </p>
        </div>
        <div class="space-y-2">
            <div class="flex gap-3">
                <button :disabled="count <= 0" type="button" @click="count--" class=" border h-fit w-fit px-1 rounded-md disabled:text-gray-200">
                    <i class="ri-subtract-line leading-none"></i>
                </button>
                <p>
                    {{ count }}
                </p>
                <button type="button" @click="count++" class=" border h-fit w-fit px-1 rounded-md disabled:text-gray-200">
                    <i class="ri-add-line leading-none"></i>
                </button>
            </div>
            <button class="w-full text-xs bg-gray-400 p-1.5 rounded-md">
                Add to Order
            </button>
        </div>
    </div>
</template>
<script>
export default {
    name: 'UserCard',
    props: {
        title: {
            type: String,
            default: 'Test Title',
        },
        price: {
            type: Number,
            default: 0,
        },
    },
    data() {
        return {
            count : 0,
        };
    },
};
</script>