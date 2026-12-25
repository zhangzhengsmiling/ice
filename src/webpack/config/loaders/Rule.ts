import { RuleSetConditionAbsolute, RuleSetRule } from 'webpack';

type RuleCondition = string | RegExp | ((value: string) => boolean) | RuleSetConditionAbsolute;

export default class Rule {
  _options: RuleSetRule = {};

  static of() {
    return new Rule();
  }

  getOptions() {
    return this._options;
  }

  test(regexp: RegExp) {
    this._options.test = regexp;
    return this;
  }

  type(type: RuleSetRule['type']) {
    this._options.type = type;
    return this;
  }

  parser(value: RuleSetRule['parser']) {
    this._options.parser = value;
    return this;
  }

  generator(value: RuleSetRule['generator']) {
    this._options.generator = value;
    return this;
  }

  enforce(type: 'pre' | 'post') {
    this._options.enforce = type;
    return this;
  }

  include(path: RuleCondition) {
    if (!this._options.include) this._options.include = [];
    (this._options.include as Array<RuleCondition>).push(path);
    return this;
  }

  exclude(path: RuleCondition) {
    if (!this._options.exclude) this._options.exclude = [];
    (this._options.exclude as Array<RuleCondition>).push(path);
    return this;
  }
  // eslint-disable-next-line
  use(loader: any) {
    if (!this._options.use) this._options.use = [];
    (this._options.use as Array<RuleCondition>).unshift(loader);
    return this;
  }

  issuer(condition: RuleCondition) {
    if (!this._options.issuer) this._options.issuer = [];
    (this._options.issuer as Array<RuleCondition>).push(condition);
    return this;
  }

  layer(layer: string) {
    this._options.layer = layer;
    return this;
  }

  issuerLayer(condition: RuleCondition) {
    if (!this._options.issuerLayer) this._options.issuerLayer = [];
    (this._options.issuerLayer as Array<RuleCondition>).push(condition);
    return this;
  }

  mimetype(mimetype: string) {
    this._options.mimetype = mimetype;
    return this;
  }
}
