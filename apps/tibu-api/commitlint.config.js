module.exports = {
	extends: ['@commitlint/config-conventional'],
	plugins: ['commitlint-plugin-function-rules'],
	rules: {
		'body-leading-blank': [1, 'always'],
		'body-max-line-length': [2, 'always', 200],
		'footer-leading-blank': [1, 'always'],
		'footer-max-line-length': [2, 'always', 100],
		'header-max-length': [2, 'always', 72],
		'subject-case': [
			2,
			'never',
			['sentence-case', 'start-case', 'pascal-case', 'upper-case'],
		],
		'subject-empty': [0],
		'subject-full-stop': [2, 'never', '.'],
		'type-case': [2, 'always', 'lower-case'],
		'type-empty': [0],
		'type-enum': [0],
		'function-rules/type-enum': [
			2,
			'always',
			(parsed) => {
				const { header, body, mentions } = parsed;
				const commitTypes = {
					update: {
						emoji: '🐛',
						title: 'Update',
						description: `Code relating to tweaking / update existing code but not introducing new features or fixing a bug`,
					},
					fix: {
						emoji: '🛠️',
						title: 'Bug Fixes',
						description: `Code relating to fixing a bug`,
					},
					feature: {
						emoji: '✨',
						title: 'Feature',
						description: `Code related to introducing a new feature`,
					},
					chore: {
						emoji: '♻️',
						title: 'Chores',
						description: `Changes that do not relate to a fix or feature and don't modify src or test files (for example updating dependencies)`,
					},
					docs: {
						emoji: '📚',
						title: 'Documentation',
						description: `Updates to documentation such as a the README or other markdown files`,
					},
					style: {
						emoji: '💎',
						title: 'Styles',
						description: `Changes that do not affect the meaning of the code, likely related to code formatting such as white-space, missing semi-colons, and so on.`,
					},
					test: {
						emoji: '🚨',
						title: 'Tests',
						description: `Including new or correcting previous tests`,
					},
					build: {
						emoji: '🏗️',
						title: 'Builds',
						description: `Changes that affect the build system or external dependencies`,
					},
					refactor: {
						title: 'Code Refactoring',
						emoji: '📦',
						description: `Refactored code that neither fixes a bug nor adds a feature`,
					},
				};

				const commitGithubUsernamePreRegex = `[a-z\\d](?:[a-z\\d]|-(?=[a-z\\d])){0,38}`;
				const commitHeaderPreRegex = `([\\w]){1,72}`;
				const commitBodyPreRegex = `([\\w]){1,200}`;
				const commitTypesPreRegex = `(${Object.keys(commitTypes)
					.join`|`})`;
				const commitHeaderRegex = new RegExp(
					`^@${commitGithubUsernamePreRegex} - @${commitTypesPreRegex}/${commitHeaderPreRegex}`,
				);
				const commitBodyRegex = new RegExp(commitBodyPreRegex);

				const isHeaderValid = commitHeaderRegex.test(header);
				const isBodyValid = commitBodyRegex.test(body);

				if (isHeaderValid && (isBodyValid || body === null)) {
					const commitType = mentions[1];
					const commitTypeObj = commitTypes[commitType];
					const { emoji, title } = commitTypeObj;
					let succuessMessage = `${emoji} ${title} : ${header}\n`;

					if (body === null) {
						succuessMessage += `(🪄  Commit useful trick : You can add an extra -m option in your next commits to mention more details about it.)\n`;
					}
					console.info(succuessMessage);

					return [true];
				}

				let promptMessage = '\n';

				// commit Header help message
				if (!isHeaderValid) {
					promptMessage += `Expected naming convention parts :\n(1) Github username : @username with length in this range [1, 38]\n(2) Space caracter : ( )\n(3) Minus symbol : (-)\n(4) Space caracter : ( )\n(5) At caracter : (@)\n(6) Commit Type : ${commitTypesPreRegex}\n(7) Slash symbol : (/)\n(8) Commit Header : any letter, digit or underscore with length in this range [1, 72]\nExample: @test - @feature/add proposal flow\n`;
				}

				// commit Body help message
				if (!isBodyValid) {
					promptMessage += `[Commit Body] : Matches any letter, digit or underscore with length in this range [1,200] \nExample: This is a descrition\n`;
				}

				return [false, promptMessage];
			},
		],
	},
};
