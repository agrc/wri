import { assert, describe, test } from 'vitest';
import { translateLandManagerToAdmin, translateLandOwnerToOwner } from './translationLayerUtil.js';

describe('translationLayerUtil: Land Owner', () => {
  test.each([
    ['BIA', 'Tribal'],
    ['NTVALL', 'Tribal'],
    ['NTVPIC', 'Tribal'],
    ['BLM', 'Federal'],
    ['BOP', 'Federal'],
    ['DOD', 'Federal'],
    ['DOE', 'Federal'],
    ['NPS', 'Federal'],
    ['USA', 'Federal'],
    ['USFS', 'Federal'],
    ['BPA', 'Federal'],
    ['DHS', 'Federal'],
    ['DOI', 'Federal'],
    ['DOT', 'Federal'],
    ['FAA', 'Federal'],
    ['FHA', 'Federal'],
    ['GSA', 'Federal'],
    ['HHS', 'Federal'],
    ['IBC', 'Federal'],
    ['IBWC', 'Federal'],
    ['NOAA', 'Federal'],
    ['OTHFE', 'Federal'],
    ['USACE', 'Federal'],
    ['USAF', 'Federal'],
    ['USCG', 'Federal'],
    ['USDA', 'Federal'],
    ['USMC', 'Federal'],
    ['USN', 'Federal'],
    ['USPS', 'Federal'],
    ['USSF', 'Federal'],
    ['VA', 'Federal'],
    ['ST', 'State'],
    ['STF', 'State'],
    ['STL', 'State'],
    ['STP', 'State'],
    ['STW', 'State'],
    ['STE', 'State'],
    ['STOTH', 'State'],
    ['PVT', 'Private'],
    ['LG', 'Private'],
    ['UND', 'Unknown'],
    ['WTR', 'Unknown'],
  ])('should map owner %s to %s', (landOwner, owner) => {
    assert(translateLandOwnerToOwner(landOwner, '') === owner);
  });
  test('should return State if land owner is BOR and land manager is STP', () => {
    const landOwner = 'BOR';
    const landManager = 'STP';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'State');
  });
  test('should return Federal if land owner is BOR and land manager is not STP', () => {
    assert(translateLandOwnerToOwner('BOR', 'BLM') === 'Federal');
  });
  test('should return Private if land owner is USFWS and land manager is STW', () => {
    const landOwner = 'USFWS';
    const landManager = 'STW';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'Private');
  });
  test('should return Federal if land owner is USFWS and land manager is not STW', () => {
    assert(translateLandOwnerToOwner('USFWS', 'USFWS') === 'Federal');
  });
  test("should fall through if land owner type isn't recognized", () => {
    const landOwner = 'ABC';
    const landManager = 'STP';
    assert(translateLandOwnerToOwner(landOwner, landManager) === 'ABC');
  });
});

describe('translationLayerUtil: Land Manager', () => {
  test.each([
    ['BIA', 'Tribal'],
    ['BOR', 'BR'],
    ['USA', 'DOD'],
    ['PVT', 'Private'],
    ['STF', 'FFSL'],
    ['STL', 'SITLA'],
    ['STP', 'USP'],
    ['STW', 'UDWR'],
    ['USAF', 'DOD'],
  ])('should translate manager %s to admin %s', (landManager, admin) => {
    assert(translateLandManagerToAdmin(landManager, '') === admin);
  });
  test('should return NRGA if land manager is USFS and state symbology is NRGA', () => {
    const landManager = 'USFS';
    const stateSymbology = 'NRGA';
    assert(translateLandManagerToAdmin(landManager, stateSymbology) === 'NRGA');
  });
  test('should return USFS if land manager is USFS and state symbology is not NRGA', () => {
    assert(translateLandManagerToAdmin('USFS', '') === 'USFS');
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
