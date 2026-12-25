import Rule from './Rule';

describe('Rule', () => {
  it('builds rule options through the chainable api', () => {
    const rule = Rule.of()
      .test(/\.ts$/)
      .include('/src')
      .exclude('/dist')
      .use({ loader: 'esbuild-loader' });
    const options = rule.getOptions();
    expect(options.test).toEqual(/\.ts$/);
    expect(options.include).toEqual(['/src']);
    expect(options.exclude).toEqual(['/dist']);
    expect(options.use).toEqual([{ loader: 'esbuild-loader' }]);
  });

  it('prepends loaders so later added loaders run last', () => {
    const rule = Rule.of().use({ loader: 'a' }).use({ loader: 'b' });
    expect(rule.getOptions().use).toEqual([{ loader: 'b' }, { loader: 'a' }]);
  });

  it('supports asset module type, parser and generator', () => {
    const rule = Rule.of()
      .test(/\.png$/)
      .type('asset')
      .parser({ dataUrlCondition: { maxSize: 1024 } })
      .generator({ filename: 'assets/[name][ext]' });
    const options = rule.getOptions();
    expect(options.type).toBe('asset');
    expect(options.parser).toEqual({ dataUrlCondition: { maxSize: 1024 } });
    expect(options.generator).toEqual({ filename: 'assets/[name][ext]' });
  });
});
