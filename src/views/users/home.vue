<template>
    <div class="user-home">
        <div class="flex bg-gray-200 shadow-md rounded-full overflow-hidden mb-4">
            <PartialTab label="Food" :active="false" /> 
            <PartialTab label="Drinks" :active="true" /> 
            <PartialTab label="Snacks" :active="false" /> 
        </div>
        <div class="space-y-3">
            <UserCard title="Nasi Goreng" :price="15000" />
            <UserCard title="Mie Goreng" :price="12000" />
            <UserCard title="Ayam Bakar" :price="20000" />
        </div>
    </div>
</template>