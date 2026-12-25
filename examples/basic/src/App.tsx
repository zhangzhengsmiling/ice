import styles from './App.module.css';
import './App.less';
import './App.scss';
import logo from './logo.svg';

const App = () => {
  const config = (window as unknown as { __ICE_CONFIG__?: { env: string } }).__ICE_CONFIG__;
  return (
    <div className={styles.app}>
      <img src={logo} alt="logo" width={48} height={48} />
      <h1>Hello ice</h1>
      <p>env: {config?.env ?? 'unknown'}</p>
    </div>
  );
};

export default App;
