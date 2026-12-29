import { describe, expect, it } from 'vitest';
import { validateBarnehage } from '../server/utils/validateBarnehage';

const validInput = {
  navn: 'Solstrålen barnehage',
  organisasjonsnummer: 'TEST00099',
  kommune_id: 1,
  antall_ansatte: 10,
  antall_barn: 40,
  email: 'kontakt@example.com',
  aktiv: true,
  medlem_siden: '2024-01-15',
};

describe('validateBarnehage', () => {
  it('godtar gyldige data', () => {
    expect(validateBarnehage(validInput)).toEqual(validInput);
  });

  it('fjerner overflødige mellomrom', () => {
    const result = validateBarnehage({
      ...validInput,
      navn: '  Solstrålen barnehage  ',
      email: '  kontakt@example.com  ',
    });

    expect(result.navn).toBe(validInput.navn);
    expect(result.email).toBe(validInput.email);
  });

  it('godtar manglende e-postadresse', () => {
    expect(
      validateBarnehage({
        ...validInput,
        email: null,
      }).email,
    ).toBeNull();
  });

  it('konverterer tom e-postadresse til null', () => {
    expect(
      validateBarnehage({
        ...validInput,
        email: '',
      }).email,
    ).toBeNull();
  });

  it('ignorerer ukjente felter', () => {
    const result = validateBarnehage({
      ...validInput,
      id: 999,
      role: 'admin',
    });

    expect(result).toEqual(validInput);
  });

  it('godtar null ansatte og barn', () => {
    const result = validateBarnehage({
      ...validInput,
      antall_ansatte: 0,
      antall_barn: 0,
    });

    expect(result.antall_ansatte).toBe(0);
    expect(result.antall_barn).toBe(0);
  });

  it.each([
    ['navn', ''],
    ['navn', 'A'],
    ['organisasjonsnummer', 'ABC123'],
    ['kommune_id', 0],
    ['kommune_id', 1.5],
    ['kommune_id', '1'],
    ['antall_ansatte', -1],
    ['antall_ansatte', 2.5],
    ['antall_barn', -5],
    ['antall_barn', '40'],
    ['email', 'ugyldig-email'],
    ['aktiv', 'true'],
    ['medlem_siden', '2024-02-30'],
    ['medlem_siden', '2023-02-29'],
    ['medlem_siden', '15.01.2024'],
  ])('avviser ugyldig felt: %s (%s)', (field, value) => {
    expect(() =>
      validateBarnehage({
        ...validInput,
        [field]: value,
      }),
    ).toThrow(
      expect.objectContaining({
        statusCode: 400,
      }),
    );
  });

  it.each([null, undefined, [], 'tekst', 42].map(
  (input) => [input],
))(
    'avviser ugyldig input: %s',
    (input) => {
      expect(() => validateBarnehage(input)).toThrow(
        expect.objectContaining({
          statusCode: 400,
        }),
      );
    },
  );
});