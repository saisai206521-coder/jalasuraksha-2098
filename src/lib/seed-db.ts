
import { getFirebaseAdmin } from '@/lib/firebase-admin';

// The Admin SDK gives us privileged access to Firestore, bypassing security rules.
const { db } = getFirebaseAdmin();

const locationData = {
    states: {
        'andhra_pradesh': { name: 'Andhra Pradesh' },
        'tamil_nadu': { name: 'Tamil Nadu' },
        'kerala': { name: 'Kerala' },
        'telangana': { name: 'Telangana' },
    },
    districts: {
        'andhra_pradesh': {
            'anathapuram': { name: 'Anathapuram' },
            'prakasam': { name: 'Prakasam' },
        },
        'tamil_nadu': {
            'coimbatore': { name: 'Coimbatore' },
            'madurai': { name: 'Madurai' },
            'chennai': { name: 'Chennai' },
        },
        'kerala': {
            'thiruvananthapuram': { name: 'Thiruvananthapuram' },
            'kottayam': { name: 'Kottayam' },
        },
        'telangana': {
            'nizamabad': { name: 'Nizamabad' },
        }
    },
    mandals: {
        'anathapuram': {
             'hindupur': { name: 'Hindupur' },
             'dharmavaram': { name: 'Dharmavaram' },
        },
        'prakasam': { 'ongole': { name: 'Ongole' } },
        'coimbatore': { 'coimbatore_south': { name: 'Coimbatore South' } },
        'madurai': { 'madurai_north': { name: 'Madurai North' } },
        'thiruvananthapuram': { 'neyyattinkara': { name: 'Neyyattinkara' } },
        'nizamabad': { 'bodhan': { name: 'Bodhan' } },
        'chennai': {
            'teynampet': { name: 'Teynampet' },
            'mylapore': { name: 'Mylapore' },
            'ramapuram': { name: 'Ramapuram' },
            't_nagar': { name: 'T. Nagar' },
        },
        'kottayam': {
            'kottayam': { name: 'Kottayam' },
            'changanassery': { name: 'Changanassery' },
        }
    },
    panchayats: {
        'hindupur': { 'lepaskhi': { name: 'Lepakshi' } },
        'dharmavaram': { 'kunuthuru': { name: 'Kunuthuru' } },
        'ongole': { 'kothapatnam': { name: 'Kothapatnam' } },
        'coimbatore_south': { 
            'madukkarai': { name: 'Madukkarai' },
            'chettipalayam': { name: 'Chettipalayam' },
        },
        'madurai_north': { 'melur': { name: 'Melur' } },
        'neyyattinkara': { 'chenkal': { name: 'Chenkal' } },
        'bodhan': { 'bodhan_town': { name: 'Bodhan Town' } },
        'teynampet': { 'thousand_lights': { name: 'Thousand Lights' }, 'alwarpet': { name: 'Alwarpet' } },
        'mylapore': { 'royapettah': { name: 'Royapettah' } },
        'ramapuram': { 'ramapuram': { name: 'Ramapuram' } },
        't_nagar': { 't_nagar': { name: 'T. Nagar' } },
        'kottayam': { 'kumarakom': { name: 'Kumarakom' }, 'vijayapuram': { name: 'Vijayapuram' } },
        'changanassery': { 'vazhappally': { name: 'Vazhappally' }, 'paippad': { name: 'Paippad' } },
    },
    pipelines: {
        'kothapatnam': [
            { id: "KTPM-MAIN-01", name: "Kothapatnam Main Feeder", type: "main", status: "working", lastUpdated: new Date().toISOString(), details: { lengthKm: 4.5 }, nodes: [ { latitude: 15.485, longitude: 80.125 }, { latitude: 15.490, longitude: 80.130 } ] },
            { id: "KTPM-DIST-01", name: "Beach Road Distribution", type: "distribution", status: "working", lastUpdated: new Date().toISOString(), details: { lengthKm: 2.1 }, nodes: [ { latitude: 15.490, longitude: 80.130 }, { latitude: 15.492, longitude: 80.135 } ] },
            { id: "KTPM-DIST-02", name: "Fisherman Colony Line", type: "distribution", status: "attention", lastUpdated: new Date().toISOString(), details: { lengthKm: 1.8 }, nodes: [ { latitude: 15.490, longitude: 80.130 }, { latitude: 15.488, longitude: 80.138 } ] },
            { id: "KTPM-LAT-BCH-01", name: "Beachside Resorts Laterals", type: "lateral", status: "working", lastUpdated: new Date().toISOString(), details: { lengthKm: 1.2 }, nodes: [ { latitude: 15.492, longitude: 80.135 }, { latitude: 15.494, longitude: 80.137 } ] },
            { id: "KTPM-LAT-FSH-01", name: "South Colony Laterals", type: "lateral", status: "faulty", lastUpdated: new Date().toISOString(), details: { lengthKm: 0.9 }, nodes: [ { latitude: 15.488, longitude: 80.138 }, { latitude: 15.486, longitude: 80.140 } ] }
        ],
    },
    markers: {
        'kothapatnam': [
            { id: 'KTPM-OHT-01', name: 'Kothapatnam Main OHT', type: 'Overhead Tank', location: { latitude: 15.485, longitude: 80.125 }, status: 'operational' },
            { id: 'KTPM-PMP-01', name: 'Coastal Pump Station', type: 'Pump House', location: { latitude: 15.4855, longitude: 80.1245 }, status: 'operational' },
            { id: 'KTPM-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 15.490, longitude: 80.130 }, status: 'operational' },
            { id: 'KTPM-VLV-02', name: 'Beach Road Valve', type: 'Valve', location: { latitude: 15.492, longitude: 80.135 }, status: 'maintenance' },
            { id: 'KTPM-TAP-01', name: 'Public Tap - Beach', type: 'Public Tap', location: { latitude: 15.4945, longitude: 80.1375 }, status: 'operational' },
            { id: 'KTPM-TAP-02', name: 'Public Tap - Fisherman Colony', type: 'Public Tap', location: { latitude: 15.487, longitude: 80.139 }, status: 'faulty' },
            { id: 'KTPM-LEAK-01', name: 'Leak on Fisherman Colony Line', type: 'Leakage', location: { latitude: 15.4885, longitude: 80.1385 }, status: 'reported' },
        ],
    }
};

async function seedDatabase() {
  try {
    console.log('Starting to seed database with location data using Admin SDK...');
    const batch = db.batch();

    // Seed states
    for (const [stateId, stateData] of Object.entries(locationData.states)) {
      const stateRef = db.collection('states').doc(stateId);
      batch.set(stateRef, stateData);
      
      // Seed districts for this state
      const districts = locationData.districts[stateId as keyof typeof locationData.districts];
      if (districts) {
        for (const [districtId, districtData] of Object.entries(districts)) {
          const districtRef = stateRef.collection('districts').doc(districtId);
          batch.set(districtRef, districtData);

           const mandals = locationData.mandals[districtId as keyof typeof locationData.mandals];
           if (mandals) {
             for (const [mandalId, mandalData] of Object.entries(mandals)) {
                const mandalRef = districtRef.collection('mandals').doc(mandalId);
                batch.set(mandalRef, mandalData);

                const panchayats = locationData.panchayats[mandalId as keyof typeof locationData.panchayats];
                if (panchayats) {
                    for (const [panchayatId, panchayatData] of Object.entries(panchayats)) {
                        const panchayatRef = mandalRef.collection('panchayats').doc(panchayatId);
                        batch.set(panchayatRef, panchayatData);

                        const pipelines = locationData.pipelines[panchayatId as keyof typeof locationData.pipelines];
                        if (pipelines) {
                            for (const pipeline of pipelines) {
                                const pipelineRef = panchayatRef.collection('pipelines').doc(pipeline.id);
                                batch.set(pipelineRef, pipeline);
                            }
                        }
                        
                        const markers = locationData.markers[panchayatId as keyof typeof locationData.markers];
                        if (markers) {
                            for (const marker of markers) {
                                const markerRef = panchayatRef.collection('markers').doc(marker.id);
                                batch.set(markerRef, marker);
                            }
                        }
                    }
                }
             }
           }
        }
      }
    }
    
    await batch.commit();
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
