import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'vote.json');

export function readVotes() {
      if (!fs.existsSync(filePath)) {
            return { bullish: 0, bearish: 0 };
      }

        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

export function writeVotes(data: any) {
      fs.writeFileSync(filePath, JSON.stringify(data));
}