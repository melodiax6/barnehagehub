import { createError } from 'h3';
export function validateBarnehage(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ugyldige data',
    });
  }

  const body = input as Record<string, unknown>;

  const invalid = (message: string): never => {
    throw createError({
      statusCode: 400,
      statusMessage: message,
    });
  };

  const navn = body.navn;
  const organisasjonsnummer = body.organisasjonsnummer;
  const kommuneId = body.kommune_id;
  const antallAnsatte = body.antall_ansatte;
  const antallBarn = body.antall_barn;
  const email = body.email;
  const aktiv = body.aktiv;
  const medlemSiden = body.medlem_siden;

  if (typeof navn !== 'string' || navn.trim().length < 2) {
    return invalid('Ugyldig navn');
  }

  if (
    typeof organisasjonsnummer !== 'string' ||
    !/^(?:\d{9}|TEST\d{5})$/.test(organisasjonsnummer.trim())
  ) {
    return invalid('Ugyldig organisasjonsnummer');
  }

  if (
    typeof kommuneId !== 'number' ||
    !Number.isInteger(kommuneId) ||
    kommuneId <= 0
  ) {
    return invalid('Ugyldig kommune');
  }

  if (
    typeof antallAnsatte !== 'number' ||
    !Number.isInteger(antallAnsatte) ||
    antallAnsatte < 0
  ) {
    return invalid('Ugyldig antall ansatte');
  }

  if (
    typeof antallBarn !== 'number' ||
    !Number.isInteger(antallBarn) ||
    antallBarn < 0
  ) {
    return invalid('Ugyldig antall barn');
  }

  if (
    email !== null &&
    email !== undefined &&
    email !== '' &&
    (
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    )
  ) {
    return invalid('Ugyldig e-postadresse');
  }

  if (typeof aktiv !== 'boolean') {
    return invalid('Ugyldig medlemsstatus');
  }

  if (
    typeof medlemSiden !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(medlemSiden)
  ) {
    return invalid('Ugyldig medlemsdato');
  }

  const date = new Date(medlemSiden);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== medlemSiden
  ) {
    return invalid('Ugyldig medlemsdato');
  }

  return {
    navn: navn.trim(),
    organisasjonsnummer: organisasjonsnummer.trim(),
    kommune_id: kommuneId,
    antall_ansatte: antallAnsatte,
    antall_barn: antallBarn,
    email: typeof email === 'string' ? email.trim() || null : null,
    aktiv,
    medlem_siden: medlemSiden,
  };
}