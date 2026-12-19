<script setup lang="ts">
interface BarnehageInput {
  navn: string;
  kommune: string;
  antallAnsatte: number;
  aktiv: boolean;
}

const emit = defineEmits<{
  add: [barnehage: BarnehageInput];
}>();

const barnehage = reactive({
  navn: '',
  kommune: '',
  antallAnsatte: 0,
  aktiv: true
});

const clearForm = () => {
  barnehage.navn = '';
  barnehage.kommune = '';
  barnehage.antallAnsatte = 0;
  barnehage.aktiv = true;
};

const handleAddBarnehage = () => {
  if (
    !barnehage.navn ||
    !barnehage.kommune ||
    !Number.isInteger(barnehage.antallAnsatte) ||
    barnehage.antallAnsatte < 0
  ) {
    alert('Vennligst fyll ut alle feltene korrekt.');
    return;
  }
  
  emit('add', { ...barnehage });
  clearForm();
};
</script>
<template>
 <form @submit.prevent="handleAddBarnehage">
    <input
      v-model.trim="barnehage.navn"
      type="text"
      placeholder="Navn på barnehage"
    />

    <input
      v-model.trim="barnehage.kommune"
      type="text"
      placeholder="Kommune"
    />

    <input
      v-model.number="barnehage.antallAnsatte"
      type="number"
      min="0"
      step="1"
      placeholder="Antall ansatte"
    />

    <label>
      <input
        v-model="barnehage.aktiv"
        type="checkbox"
      />
      Aktivt medlemskap
    </label>

    <button type="submit">
      Legg til barnehage
    </button>
  </form>
</template>