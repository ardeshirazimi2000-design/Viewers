import enUS from '../en-US';
import AboutModal from './AboutModal.json';
import AppearanceModal from './AppearanceModal.json';
import Buttons from './Buttons.json';
import CaptureViewportModal from './CaptureViewportModal.json';
import Colormaps from './Colormaps.json';
import Common from './Common.json';
import DataRow from './DataRow.json';
import DataSourceConfiguration from './DataSourceConfiguration.json';
import DataPicker from './DatePicker.json';
import EncapsulatedDocument from './EncapsulatedDocument.json';
import ErrorBoundary from './ErrorBoundary.json';
import FidelityIndicator from './FidelityIndicator.json';
import Header from './Header.json';
import Messages from './Messages.json';
import SidePanel from './SidePanel.json';
import StudyBrowser from './StudyBrowser.json';
import StudyList from './StudyList.json';
import UserPreferencesModal from './UserPreferencesModal.json';

// Persian translations override the English resources; all untranslated
// namespaces and keys remain available through the English fallback.
export default {
  fa: {
    ...enUS['en-US'],
    AboutModal,
    AppearanceModal,
    Buttons,
    CaptureViewportModal,
    Colormaps,
    Common,
    DataRow,
    DataSourceConfiguration,
    DatePicker: DataPicker,
    EncapsulatedDocument,
    ErrorBoundary,
    FidelityIndicator,
    Header,
    Messages,
    SidePanel,
    StudyBrowser,
    StudyList,
    UserPreferencesModal,
  },
};
