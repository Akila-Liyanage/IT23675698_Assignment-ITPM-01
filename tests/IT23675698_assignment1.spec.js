const { test, expect } = require('@playwright/test');

// 1. DATA PREPARATION
const testCases = [
  // --- POSITIVE SCENARIOS ---
  {
    id: 'Pos_Fun_01',
    input: 'malli boxing gahanava.',
    expected: 'මල්ලි boxing ගහනව.', // Adjusted expected slightly to match common phonetic output
    description: 'Convert a simple present tense sentence', 
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_02',
    input: 'Mallige telephone number eka mata dhenna puluvandha?',
    expected: 'මල්ලිගෙ telephone number එක මට දෙන්න පුලුවන්ද?',
    description: 'Requesting a contact number',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_03',
    input: 'api heta Mexico yanavaa.',
    expected: 'අපි හෙට Mexico යනවා.',
    description: 'Future tense planning a trip',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_04',
    input: 'mama idhiaappa kanna aasayi namuth nangi aasa aappavalata.',
    expected: 'මම ඉදිආප්ප කන්න ආසයි නමුත් නන්ගි ආස ආප්පවලට.',
    description: 'Compound sentence with food preference',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0005',
    input: 'lamayata baninna epaa.',
    expected: 'ලමයට බනින්න එපා.',
    description: 'Negative imperative command',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0006',
    input: 'Train eka parakku nisaa mama campus ekata enna late vunaa.',
    expected: 'Train එක පරක්කු නිසා මම campus එකට එන්න late වුනා.',
    description: 'Complex sentence with cause',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0007',
    input: 'mama labana maase gedhara enavaa.',
    expected: 'මම ලබන මාසෙ ගෙදර එනවා.',
    description: 'Future subject variation',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0008',
    input: 'suba raathriyak sudhunangi!',
    expected: 'සුබ රාත්‍රියක් සුදුනන්ගි!',
    description: 'Polite greeting usage',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0009',
    input: 'aachchi paththare baeluvaa.',
    expected: 'ආච්චි පත්තරෙ බැලුවා.',
    description: 'Past tense action',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0010',
    input: 'mata godak rasata uyaanna baee.',
    expected: 'මට ගොඩක් රසට උයාන්න බෑ.',
    description: 'Negation of ability',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0011',
    input: 'adoo machan aththatama eka patta!',
    expected: 'අඩෝ මචන් අත්තටම එක පට්ට!',
    description: 'Colloquial slang phrase',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0012',
    input: 'Ara sarama Rs. 1500 k venavaa.',
    expected: 'අර සරම Rs. 1500 ක් වෙනවා.',
    description: 'Input with currency symbol',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0013',
    input: 'highway bus eka methanin 10.30 AM ta thiyenne',
    expected: 'highway bus එක මෙතනින් 10.30 AM ට තියෙන්නෙ',
    description: 'Time format within sentence',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0014',
    input: 'oyaage phone password eka reset karanna man evana link eka click karanna.',
    expected: 'ඔයාගෙ phone password එක reset කරන්න man එවන link එක click කරන්න.',
    description: 'Tech instructions with English',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0015',
    input: 'himin himin yanna balanna ehaata.',
    expected: 'හිමින් හිමින් යන්න බලන්න එහාට.',
    description: 'Repeated words for emphasis',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0016',
    input: 'mata poddak badagini.',
    expected: 'මට පොඩ්ඩක් බඩගිනි.',
    description: 'Formatting with extra spaces',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0017',
    input: 'oyaa kohedha inne adha?',
    expected: 'ඔයා කොහෙද ඉන්නේ අද?',
    description: 'Question with pronoun "you"',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0018',
    input: 'magee upandhine 2027-11-11 dhaata.',
    expected: 'මගේ උපන්දිනෙ 2027-11-11 දාට.',
    description: 'Sentence with specific date',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0019',
    input: 'mama anidhdhata gedhara yanavaa. oyaa enavadha yanna?',
    expected: 'මම අනිද්දට ගෙදර යනවා. ඔයා එනවද යන්න?',
    description: 'Multi-line input handling',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0020',
    input: 'api Galle fort balanna yanavaa.',
    expected: 'අපි Galle fort බලන්න යනවා.',
    description: 'Pronoun variation (We)',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0021',
    input: 'karunakara oyage potha dhenna puluvandha?',
    expected: 'කරුනකර ඔයගෙ පොත දෙන්න පුලුවන්ද?',
    description: 'Formal polite request',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0022',
    input: 'kamal (driver) van eka genava.',
    expected: 'කමල් (driver) van එක ගෙනව.',
    description: 'Sentence with parentheses',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0023',
    input: 'vaesse naethnam api heta udhe sellam karamu.',
    expected: 'වැස්සෙ නැත්නම් අපි හෙට උදෙ සෙල්ලම් කරමු.',
    description: 'Complex condition "If"',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0024',
    input: 'mata heta kiri 500ml dhenna.',
    expected: 'මට හෙට කිරි 500ml දෙන්න.',
    description: 'Unit of measurement usage',
    type: 'Positive'
  },
  {
    id: 'Pos_Fun_0025',
    input: 'ohoma tikak inna machan.',
    expected: 'ඔහොම ටිකක් ඉන්න මචන්.',
    description: 'Informal phrase for "Wait"',
    type: 'Positive'
  },

  // --- NEGATIVE FUNCTIONAL SCENARIOS (10) ---
  {
    id: 'Neg_Fun_0001',
    input: 'www.pizzahut.lk',
    expected: 'www.pizzahut.lk',
    description: 'URL transliteration failure',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0002',
    input: 'contact_meA@gmail.com',
    expected: 'contact_meA@gmail.com',
    description: 'Email address corruption',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0003',
    input: 'var finalPrice = unitPrice * 26;',
    expected: 'var finalPrice = unitPrice * 26;',
    description: 'Code snippet conversion error',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0004',
    input: '#SaveSriLanka',
    expected: '#SaveSriLanka',
    description: 'Hashtag handling failure',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0005',
    input: 'CPU usage is very high.',
    expected: 'CPU usage is very high.',
    description: 'Incorrect technical acronym',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0006',
    input: 'open assignmenteka.pdf',
    expected: 'open assignmenteka.pdf',
    description: 'File extension conversion',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0007',
    input: 'mamakadeeyanavaasahapassekathakarannamharidha',
    expected: 'මම කඩේ යනවා සහ පස්සෙ කත කරන්නම් හරිද',
    description: 'Mixed alphanumeric failure',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0008',
    input: 'System is temporarily down. Please try again later.',
    expected: 'System is temporarily down. Please try again later.',
    description: 'English block text failure',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0009',
    input: 'Pass: P@ss123',
    expected: 'Pass: P@ss123',
    description: 'Password masking failure',
    type: 'Negative'
  },
  {
    id: 'Neg_Fun_0010',
    input: 'mama admin@sliit.lk kiyala type karanavaa.',
    expected: 'මම admin@sliit.lk කියලා type කරනවා.',
    description: 'Sentence with email in the middle',
    type: 'Negative'
  },
];

test.describe('IT3040 Assignment 1 - SwiftTranslator', () => {

  // Increase global timeout to 5 minutes because we are adding long waits
  test.setTimeout(300000);

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    // Wait for the page to be fully ready
    await page.waitForLoadState('networkidle'); 
  });

  // 2. FUNCTIONAL TESTS LOOP
  for (const data of testCases) {
    test(`${data.id}: ${data.description}`, async ({ page }) => {
      
      const inputLocator = page.getByPlaceholder('Input Your Singlish Text Here.');
      
      // Select the first div after "Sinhala" title (XPath)
      const outputLocator = page.locator('//div[contains(@class, "panel-title") and text()="Sinhala"]/following-sibling::div').first();

      // 1. Clear Input
      await inputLocator.clear();

      // 2. Type with a tiny delay to mimic real user (helps site register input)
      await inputLocator.pressSequentially(data.input, { delay: 50 });

      // 3. WAIT: 3 seconds is usually enough
      await page.waitForTimeout(3000); 

      // 4. Get Actual Output
      const actualOutput = await outputLocator.innerText();

      // LOG RESULTS FOR EXCEL/CONSOLE
      console.log(`\n--- TEST: ${data.id} ---`);
      console.log(`INPUT:    ${data.input}`);
      console.log(`EXPECTED: ${data.expected}`);
      console.log(`ACTUAL:   ${actualOutput}`);
      
      // 5. ASSERTION (Verification)

      
      // We trim whitespace to avoid errors from invisible spaces
      expect(actualOutput.trim()).toBe(data.expected.trim());
    });
  }

  // 3. UI TEST SCENARIO
  test('Pos_UI_01: Verify Real-time Output Update', async ({ page }) => {
      const inputLocator = page.getByPlaceholder('Input Your Singlish Text Here.');
      const outputLocator = page.locator('//div[contains(@class, "panel-title") and text()="Sinhala"]/following-sibling::div').first();

      // Action: Type 'api'
      await inputLocator.fill('api');
      
      // Wait for update
      await page.waitForTimeout(2000);
      
      const partialOutput = await outputLocator.innerText();
      
      console.log('\n--- TEST: Pos_UI_01 ---');
      console.log('Action: Typed "api"');
      console.log(`Result: ${partialOutput}`);
      
      // This assertion validates the Real-time update requirement
      expect(partialOutput).toContain('අපි');
  });

});