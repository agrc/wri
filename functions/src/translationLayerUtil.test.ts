import { assert, describe, test } from 'vitest';
import { translateLandManagerToAdmin, translateLandOwnerToOwner } from './translationLayerUtil.js';

describe('translationLayerUtil: Land Owner', () => {
  test('should detect tribal land ownership', () => {
    const landOwner = 'BIA';
    assert(translateLandOwnerToOwner(landOwner, '') === 'Tribal');
  });
  test('should detect federal land ownership', () => {
    const landOwner = 'USFS';
    assert(translateLandOwnerToOwner(landOwner, '') === 'Federal');
  });
  test('should detect state land ownership', () => {
    const landOwner = 'STP';
    assert(translateLandOwnerToOwner(landOwner, '') === 'State');
  });
  test('should detect unknown land ownership', () => {
    const landOwner = 'UND';
    assert(translateLandOwnerToOwner(landOwner, '') === 'Unknown');
  });
  test('should detect private land ownership', () => {
    const landOwner = 'PVT';
    assert(translateLandOwnerToOwner(landOwner, '') === 'Private');
  });
  test('should return State if land owner is BOR and land manager is STP', () => {
    const landOwner = 'BOR';
    const landManager = 'STP';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'State');
  });
  test('should return Private if land owner is USFWS and land manager is STW', () => {
    const landOwner = 'USFWS';
    const landManager = 'STW';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'Private');
  });
  test("should fall through if land owner type isn't recognized", () => {
    const landOwner = 'ABC';
    const landManager = 'STP';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'ABC');
  });
});

describe('translationLayerUtil: Land Manager', () => {
  test('should correctly translate explicitly listed manager codes', () => {
    const landManager = 'STW';
    assert(translateLandManagerToAdmin(landManager, '') === 'UDWR');
  });
  test('should return NRGA if land manager is USFS and state symbology is NRGA', () => {
    const landManager = 'USFS';
    const stateSymbology = 'NRGA';
    assert(translateLandManagerToAdmin(landManager, stateSymbology) === 'NRGA');
  });
  test('should return State for any state department', () => {
    const landManager = 'ST';
    assert(translateLandManagerToAdmin(landManager, '') === 'State');
  });
  test('should not change for BLM, DOD, DOE, NPS, USFWS', () => {
    const managers = ['BLM', 'DOD', 'DOE', 'NPS', 'USFWS'];
    managers.forEach((landManager) => {
      assert(translateLandManagerToAdmin(landManager, '') === landManager);
    });
  });
});
