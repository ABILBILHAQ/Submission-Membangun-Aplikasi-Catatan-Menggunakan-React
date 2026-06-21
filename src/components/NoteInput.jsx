import React from 'react';
import autoBind from 'react-autobind';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
      titleError: '',
      bodyError: '',
    };
    autoBind(this);
  }

  validateTitle = () => {
    const { title } = this.state;
    if (title.trim() === '') {
      this.setState({ titleError: 'Judul tidak boleh kosong.' });
      return true; 
    }
    if (title.length < 3 || title.length > 50) {
      this.setState({
        titleError: 'Judul harus setidaknya memiliki 3 sampai 50 karakter.',
      });
      return true;
    }
    this.setState({ titleError: '' });
    return false;
  };

  validateBody = () => {
    const { body } = this.state;
    if (body.trim() === '') {
      this.setState({ bodyError: 'Isi Catatan tidak boleh kosong.' });
      return true;
    }
    if (body.length < 3 || body.length > 200) {
      this.setState({
        bodyError: 'Isi Catatan harus setidaknya memiliki 3 sampai 200 karakter.',
      });
      return true; 
    }
    this.setState({ bodyError: '' });
    return false;
  };

  onChangeTitle(event) {
    const title = event.target.value;
    if (title.length > 50) return;
    this.setState({ title, titleError: '' });
  }

  onChangeBody(event) {
    const body = event.target.value;
    if (body.length > 200) return;
    this.setState({ body, bodyError: '' });
  }

  onSubmit(event) {
    event.preventDefault();
    if (this.validateTitle() || this.validateBody()) {
      return;
    }
    this.props.addNotes(this.state);
    this.setState({ title: '', body: '', titleError: '', bodyError: '' });
  }

  render() {
    const { title, body, titleError, bodyError } = this.state;

    return (
      <div data-testid="note-input" className="note-input">
        <form data-testid="note-input-form" onSubmit={this.onSubmit}>
          <h1 className="note-input__title">Buat catatan</h1>
          
          <div className="note-input__label-group">
            <label htmlFor="title" className="note-input__label">Judul</label>
            <span data-testid="note-input-title-remaining" className="note-input__title__char-limit">
              {50 - title.length} karakter tersisa
            </span>
          </div>
          <input
            type="text"
            id="title"
            name="title"
            data-testid="note-input-title-field"
            placeholder="Judul Catatan..."
            value={title}
            onChange={this.onChangeTitle}
          />
          {titleError && <p className="note-input__feedback--error">{titleError}</p>}

          <div className="note-input__label-group">
            <label htmlFor="body" className="note-input__label">Isi Catatan</label>
            <span className="note-input__title__char-limit">
              {200 - body.length} karakter tersisa
            </span>
          </div>
          <textarea
            id="body"
            name="body"
            data-testid="note-input-body-field"
            cols="30"
            rows="10"
            placeholder="Isi Catatan..."
            value={body}
            onChange={this.onChangeBody}
          />
          {bodyError && <p className="note-input__feedback--error">{bodyError}</p>}

          <button data-testid="note-input-submit-button" type="submit">Simpan</button>
        </form>
      </div>
    );
  }
}

export default NoteInput;