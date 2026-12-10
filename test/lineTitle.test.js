import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { lineStatusContent } from '../src/widgets/index.js';
import { NETWORK } from '../src/network.js';

test('the title of the line status widget is a text of each language, never [object Object]', () => {
  const content = lineStatusContent({
    lines: NETWORK.lines.map((line) => ({
      id: line.id,
      name: line.name,
      status: 'normal',
      message: '',
    })),
  });
  assert.deepEqual(validateWidgetContent(content), []);
  const title = content.components[0].text;
  assert.deepEqual(Object.keys(title).sort(), ['en', 'fr']);
  for (const language of ['en', 'fr']) {
    assert.equal(typeof title[language], 'string');
    assert.notEqual(title[language], '[object Object]');
    assert.equal(title[language], NETWORK.linesName[language]);
    assert.ok(title[language].length > 0 && title[language].length <= 40);
  }
});
