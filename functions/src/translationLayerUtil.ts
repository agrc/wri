export const translateLandOwnerToOwner = (landOwner: string, landManager: string) => {
  if (landOwner == 'BIA') {
    return 'Tribal';
  } else if (landOwner == 'BOR') {
    if (landManager == 'STP') {
      return 'State';
    }
    return 'Federal';
  } else if (landOwner == 'USFWS') {
    if (landManager == 'STW') {
      return 'Private';
    }
    return 'Federal';
  } else if (
    landOwner == 'BLM' ||
    landOwner == 'BOP' ||
    landOwner == 'DOD' ||
    landOwner == 'DOE' ||
    landOwner == 'NPS' ||
    landOwner == 'USA' ||
    landOwner == 'USFS'
  ) {
    return 'Federal';
  } else if (
    landOwner == 'ST' ||
    landOwner == 'STF' ||
    landOwner == 'STL' ||
    landOwner == 'STP' ||
    landOwner == 'STW'
  ) {
    return 'State';
  } else if (landOwner == 'PVT' || landOwner == 'LG') {
    return 'Private';
  } else {
    return landOwner;
  }
};

export const translateLandManagerToAdmin = (landManager: string, stateSymbology: string) => {
  switch (landManager) {
    case 'USFS':
      if (stateSymbology == 'NRGA') {
        return 'NRGA';
      }
      return 'USFS';
    case 'BIA':
      return 'Tribal';
    case 'BOR':
      return 'BR';
    case 'USA':
      return 'DOD';
    case 'PVT':
      return 'Private';
    case 'STE':
      // Data lost: OS, DNR, UDOT, and other state departments
      return 'State';
    case 'STF':
      return 'FFSL';
    case 'STL':
      return 'SITLA';
    case 'STP':
      return 'USP';
    case 'STW':
      return 'UDWR';
    case 'USAF':
      return 'DOD';
    // BLM, DOD, DOE, NPS, USFWS all do not change!
    default:
      return landManager;
  }
};
