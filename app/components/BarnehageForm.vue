<script setup lang="ts">
interface BarnehageInput {
  navn: string;
  kommune: string;
  antallAnsatte: number;
  aktiv: boolean;
}

const props = defineProps<{
  initialData?: BarnehageInput;
}>();

const emit = defineEmits<{
  add: [barnehage: BarnehageInput];
  update: [barnehage: BarnehageInput];
}>();

const barnehage = reactive({
  navn: props.initialData?.navn ?? '',
  kommune: props.initialData?.kommune ?? '',
  antallAnsatte: props.initialData?.antallAnsatte ?? 0,
  aktiv: props.initialData?.aktiv ?? true
});
const isEditing = computed(() => !!props.initialData);  
const clearForm = () => {
  barnehage.navn = '';
  barnehage.kommune = '';
  barnehage.antallAnsatte = 0;
  barnehage.aktiv = true;
};

const handleSubmit = () => {
  if (
    !barnehage.navn ||
    !barnehage.kommune ||
    !Number.isInteger(barnehage.antallAnsatte) ||
    barnehage.antallAnsatte < 0
  ) {
    alert('Vennligst fyll ut alle feltene korrekt.');
    return;
  }
 if (isEditing.value) {
  emit('update', { ...barnehage });
} else {
  emit('add', { ...barnehage });
  clearForm();
}
};
</script>
<template>
 <form @submit.prevent="handleSubmit">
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
      {{ isEditing ? 'Oppdater barnehage' : 'Legg til barnehage' }}
    </button>
  </form>
</template>