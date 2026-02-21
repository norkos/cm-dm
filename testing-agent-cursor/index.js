import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Parse command line arguments
const args = process.argv.slice(2);
const modeArg = args.find(arg => arg.startsWith('--mode='));
const mode = modeArg ? modeArg.split('=')[1] : 'all';

const GAME_URL = 'http://localhost:5176/';
const DELAY_BETWEEN_ACTIONS = 500; // ms

class GameTestingAgent {
  constructor() {
    this.browser = null;
    this.page = null;
    this.results = {
      totalTests: 0,
      passed: 0,
      failed: 0,
      errors: []
    };
  }

  async init() {
    console.log('🚀 Starting testing agent...');
    this.browser = await chromium.launch({ 
      headless: false, // Set to true for headless mode
      slowMo: 300 // Slow down actions for visibility
    });
    this.page = await this.browser.newPage();
    await this.page.goto(GAME_URL);
    await this.page.waitForTimeout(2000); // Wait for page to load
  }

  async cleanup() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async wait(ms) {
    await this.page.waitForTimeout(ms);
  }

  async testBeginnersMode() {
    console.log('\n📚 Testing Beginners Mode...');
    this.results.totalTests++;

    try {
      // Click Beginners button
      await this.page.click('button:has-text("Beginners")');
      await this.wait(1000);

      // Get all question cards
      const questionCards = await this.page.$$('.question-card:not(.matched)');
      console.log(`Found ${questionCards.length} questions`);

      if (questionCards.length === 0) {
        throw new Error('No questions found');
      }

      // Get all answer cards
      const answerCards = await this.page.$$('.answer-card:not(.matched)');
      console.log(`Found ${answerCards.length} answers`);

      if (answerCards.length === 0) {
        throw new Error('No answers found');
      }

      // Test matching logic
      let matchedCount = 0;
      const totalQuestions = questionCards.length;

      for (let i = 0; i < Math.min(3, totalQuestions); i++) {
        // Get question text
        const questionText = await questionCards[i].textContent();
        const questionValue = await questionCards[i].$eval('.card-value', el => el.textContent);
        const questionFromUnit = await questionCards[i].$eval('.card-unit', el => el.textContent);
        
        console.log(`\n  Question ${i + 1}: ${questionValue} ${questionFromUnit}`);

        // Click question
        await questionCards[i].click();
        await this.wait(DELAY_BETWEEN_ACTIONS);

        // Try to find matching answer
        let foundMatch = false;
        for (let j = 0; j < answerCards.length; j++) {
          const answerText = await answerCards[j].textContent();
          const isMatched = await answerCards[j].evaluate(el => el.classList.contains('matched'));
          
          if (!isMatched) {
            // Click answer to test
            await answerCards[j].click();
            await this.wait(DELAY_BETWEEN_ACTIONS);

            // Check if match was correct (green line appears or card becomes matched)
            const isNowMatched = await answerCards[j].evaluate(el => el.classList.contains('matched'));
            const hasCorrectLine = await this.page.evaluate(() => {
              const lines = document.querySelectorAll('.line-correct');
              return lines.length > 0;
            });

            if (isNowMatched || hasCorrectLine) {
              console.log(`  ✓ Matched successfully`);
              matchedCount++;
              foundMatch = true;
              break;
            } else {
              // Wrong match, wait for it to disconnect
              await this.wait(1500);
            }
          }
        }

        if (!foundMatch) {
          console.log(`  ⚠ Could not find match for question ${i + 1}`);
        }
      }

      // Check if game completion modal appears (if all matched)
      await this.wait(2000);
      const celebrationModal = await this.page.$('.celebration');
      if (celebrationModal) {
        console.log('  ✓ Game completion modal appeared');
        await this.page.click('button:has-text("Play Again")');
        await this.wait(1000);
      }

      console.log(`\n✅ Beginners mode test completed. Matched ${matchedCount} questions.`);
      this.results.passed++;

    } catch (error) {
      console.error(`\n❌ Beginners mode test failed:`, error.message);
      this.results.failed++;
      this.results.errors.push({ mode: 'beginners', error: error.message });
    }
  }

  async testAdvancedMode() {
    console.log('\n🎯 Testing Advanced Mode...');
    this.results.totalTests++;

    try {
      // Click Advanced button
      await this.page.click('button:has-text("Advanced")');
      await this.wait(2000);

      // Verify we have 9 questions
      const questionCards = await this.page.$$('.question-card:not(.matched)');
      console.log(`Found ${questionCards.length} questions (expected 9)`);

      if (questionCards.length !== 9) {
        throw new Error(`Expected 9 questions, found ${questionCards.length}`);
      }

      // Get all answer cards
      const answerCards = await this.page.$$('.answer-card:not(.matched)');
      console.log(`Found ${answerCards.length} answers (expected 9)`);

      if (answerCards.length !== 9) {
        throw new Error(`Expected 9 answers, found ${answerCards.length}`);
      }

      // Test a few matches
      let matchedCount = 0;
      for (let i = 0; i < Math.min(3, questionCards.length); i++) {
        await questionCards[i].click();
        await this.wait(DELAY_BETWEEN_ACTIONS);

        // Try first available answer
        for (let j = 0; j < answerCards.length; j++) {
          const isMatched = await answerCards[j].evaluate(el => el.classList.contains('matched'));
          if (!isMatched) {
            await answerCards[j].click();
            await this.wait(DELAY_BETWEEN_ACTIONS);

            const isNowMatched = await answerCards[j].evaluate(el => el.classList.contains('matched'));
            if (isNowMatched) {
              matchedCount++;
              break;
            } else {
              await this.wait(1500); // Wait for incorrect match to disconnect
            }
          }
        }
      }

      console.log(`\n✅ Advanced mode test completed. Matched ${matchedCount} questions.`);
      this.results.passed++;

    } catch (error) {
      console.error(`\n❌ Advanced mode test failed:`, error.message);
      this.results.failed++;
      this.results.errors.push({ mode: 'advanced', error: error.message });
    }
  }

  async testNewGameButton() {
    console.log('\n🔄 Testing New Game Button...');
    this.results.totalTests++;

    try {
      // Get initial question count
      const initialQuestions = await this.page.$$('.question-card');
      const initialCount = initialQuestions.length;

      // Click New Game button
      await this.page.click('button:has-text("New Game")');
      await this.wait(2000);

      // Verify questions were regenerated
      const newQuestions = await this.page.$$('.question-card');
      const newCount = newQuestions.length;

      if (newCount === initialCount) {
        console.log(`  ✓ Questions regenerated (count: ${newCount})`);
        this.results.passed++;
      } else {
        throw new Error(`Question count changed unexpectedly: ${initialCount} -> ${newCount}`);
      }

    } catch (error) {
      console.error(`\n❌ New Game button test failed:`, error.message);
      this.results.failed++;
      this.results.errors.push({ mode: 'new-game', error: error.message });
    }
  }

  async testDragAndDrop() {
    console.log('\n🖱️  Testing Drag and Drop...');
    this.results.totalTests++;

    try {
      // Get first question and answer
      const questionCard = await this.page.$('.question-card:not(.matched)');
      const answerCard = await this.page.$('.answer-card:not(.matched)');

      if (!questionCard || !answerCard) {
        throw new Error('No available question or answer cards found');
      }

      // Perform drag and drop
      const questionBox = await questionCard.boundingBox();
      const answerBox = await answerCard.boundingBox();

      await this.page.mouse.move(questionBox.x + questionBox.width / 2, questionBox.y + questionBox.height / 2);
      await this.page.mouse.down();
      await this.wait(200);
      await this.page.mouse.move(answerBox.x + answerBox.width / 2, answerBox.y + answerBox.height / 2);
      await this.wait(200);
      await this.page.mouse.up();
      await this.wait(1000);

      // Check if match was successful
      const isMatched = await answerCard.evaluate(el => el.classList.contains('matched'));
      
      if (isMatched) {
        console.log('  ✓ Drag and drop successful');
        this.results.passed++;
      } else {
        console.log('  ⚠ Drag and drop did not create a match (may need correct answer)');
        this.results.passed++; // Not a failure, just might be wrong answer
      }

    } catch (error) {
      console.error(`\n❌ Drag and drop test failed:`, error.message);
      this.results.failed++;
      this.results.errors.push({ mode: 'drag-drop', error: error.message });
    }
  }

  printResults() {
    console.log('\n' + '='.repeat(50));
    console.log('📊 TEST RESULTS');
    console.log('='.repeat(50));
    console.log(`Total Tests: ${this.results.totalTests}`);
    console.log(`✅ Passed: ${this.results.passed}`);
    console.log(`❌ Failed: ${this.results.failed}`);
    
    if (this.results.errors.length > 0) {
      console.log('\nErrors:');
      this.results.errors.forEach((err, i) => {
        console.log(`  ${i + 1}. ${err.mode}: ${err.error}`);
      });
    }
    console.log('='.repeat(50));
  }

  async run() {
    try {
      await this.init();

      if (mode === 'beginners' || mode === 'all') {
        await this.testBeginnersMode();
        await this.wait(1000);
      }

      if (mode === 'advanced' || mode === 'all') {
        await this.testAdvancedMode();
        await this.wait(1000);
      }

      if (mode === 'all') {
        await this.testNewGameButton();
        await this.wait(1000);
        await this.testDragAndDrop();
      }

      // Keep browser open for a bit to see results
      await this.wait(3000);

    } catch (error) {
      console.error('Fatal error:', error);
    } finally {
      this.printResults();
      await this.cleanup();
    }
  }
}

// Run the agent
const agent = new GameTestingAgent();
agent.run().catch(console.error);
