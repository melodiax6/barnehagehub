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
const errors = reactive({
  navn: '',
  kommune: '',
  antallAnsatte: ''
});
const clearErrors = () => {
  errors.navn = '';
  errors.kommune = '';
  errors.antallAnsatte = '';
};
const validateForm = () => {
  clearErrors();

  if (barnehage.navn.trim().length < 2) {
    errors.navn = 'Navnet må inneholde minst 2 tegn.';
  }
  if (barnehage.kommune.trim().length < 2) {
    errors.kommune = 'Kommunen må inneholde minst 2 tegn.';
  }
  if (!Number.isInteger(barnehage.antallAnsatte) || barnehage.antallAnsatte < 0) {
   errors.antallAnsatte = 'Antall ansatte må være et heltall på 0 eller mer.';
  }
  return !errors.navn && !errors.kommune && !errors.antallAnsatte;
};
const clearForm = () => {
  barnehage.navn = '';
  barnehage.kommune = '';
  barnehage.antallAnsatte = 0;
  barnehage.aktiv = true;
};

const handleSubmit = () => {
  if (!validateForm()) {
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
 <form @submit.prevent="handleSubmit" novalidate>
    <input
      v-model.trim="barnehage.navn"
      type="text"
      placeholder="Navn på barnehage"
    />
<p v-if="errors.navn" class="text-sm text-red-600">
  {{ errors.navn }}
</p>
<p v-if="errors.kommune" class="text-sm text-red-600">
  {{ errors.kommune }}
</p>    
<p v-if="errors.antallAnsatte" class="text-sm text-red-600">
  {{ errors.antallAnsatte }}        
</p>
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