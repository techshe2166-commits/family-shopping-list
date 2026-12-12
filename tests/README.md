Firestore rules tests (emulator). From the repo root:

    npm i firebase-tools@13 @firebase/rules-unit-testing@3 firebase@10.14.1
    npx firebase emulators:exec --only firestore --project demo-x "node tests/rules.test.mjs && node tests/rules-big.test.mjs"

(firebase.json: `{"emulators":{"firestore":{"port":8085}}}`)
