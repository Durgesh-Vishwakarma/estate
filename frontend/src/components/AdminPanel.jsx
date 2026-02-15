import { useState } from "react";

const AdminPanel = ({
  content,
  onChange,
  onSave,
  auth,
  onLogin,
  onLogout,
  status,
}) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  if (!auth.isAuthed) {
    return (
      <div className="admin-shell">
        <div className="admin-card">
          <h2>Admin Login</h2>
          <p>Use the fixed credentials to access content controls.</p>
          <label>
            Email
            <input
              type="email"
              value={credentials.email}
              onChange={(event) =>
                setCredentials((prev) => ({
                  ...prev,
                  email: event.target.value,
                }))
              }
              placeholder="admin@gmail.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={credentials.password}
              onChange={(event) =>
                setCredentials((prev) => ({
                  ...prev,
                  password: event.target.value,
                }))
              }
              placeholder="1234"
            />
          </label>
          <button type="button" onClick={() => onLogin(credentials)}>
            Sign in
          </button>
          {status && <p className="admin-status">{status}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div>
          <h2>Content Manager</h2>
          <p>Update text content for each section.</p>
        </div>
        <div className="admin-actions">
          <button type="button" onClick={onSave}>
            Save Changes
          </button>
          <button type="button" className="secondary" onClick={onLogout}>
            Log out
          </button>
        </div>
      </header>

      <div className="admin-grid">
        <section className="admin-block">
          <h3>Hero</h3>
          <label>
            Kicker
            <input
              value={content.hero.kicker}
              onChange={(event) =>
                onChange(["hero", "kicker"], event.target.value)
              }
            />
          </label>
          <label>
            Title
            <input
              value={content.hero.title}
              onChange={(event) =>
                onChange(["hero", "title"], event.target.value)
              }
            />
          </label>
          <label>
            Subtitle
            <textarea
              rows="3"
              value={content.hero.subtitle}
              onChange={(event) =>
                onChange(["hero", "subtitle"], event.target.value)
              }
            />
          </label>
          <label>
            Left label
            <input
              value={content.hero.priceLeftLabel}
              onChange={(event) =>
                onChange(["hero", "priceLeftLabel"], event.target.value)
              }
            />
          </label>
          <label>
            Left price
            <input
              value={content.hero.priceLeft}
              onChange={(event) =>
                onChange(["hero", "priceLeft"], event.target.value)
              }
            />
          </label>
          <label>
            Right label
            <input
              value={content.hero.priceRightLabel}
              onChange={(event) =>
                onChange(["hero", "priceRightLabel"], event.target.value)
              }
            />
          </label>
          <label>
            Right price
            <input
              value={content.hero.priceRight}
              onChange={(event) =>
                onChange(["hero", "priceRight"], event.target.value)
              }
            />
          </label>
          <label>
            Location
            <input
              value={content.hero.location}
              onChange={(event) =>
                onChange(["hero", "location"], event.target.value)
              }
            />
          </label>
        </section>

        <section className="admin-block">
          <h3>Project Overview</h3>
          <label>
            Title
            <input
              value={content.overview.title}
              onChange={(event) =>
                onChange(["overview", "title"], event.target.value)
              }
            />
          </label>
          <label>
            Body
            <textarea
              rows="5"
              value={content.overview.body}
              onChange={(event) =>
                onChange(["overview", "body"], event.target.value)
              }
            />
          </label>
          <label>
            CTA
            <input
              value={content.overview.cta}
              onChange={(event) =>
                onChange(["overview", "cta"], event.target.value)
              }
            />
          </label>
        </section>

        <section className="admin-block">
          <h3>Connectivity</h3>
          <label>
            Title
            <input
              value={content.connectivity.title}
              onChange={(event) =>
                onChange(["connectivity", "title"], event.target.value)
              }
            />
          </label>
          {content.connectivity.items.map((item, index) => (
            <label key={`connect-${index}`}>
              Item {index + 1}
              <input
                value={item}
                onChange={(event) =>
                  onChange(["connectivity", "items", index], event.target.value)
                }
              />
            </label>
          ))}
        </section>

        <section className="admin-block">
          <h3>Amenities</h3>
          <label>
            Title
            <input
              value={content.amenities.title}
              onChange={(event) =>
                onChange(["amenities", "title"], event.target.value)
              }
            />
          </label>
          <label>
            Subtitle
            <textarea
              rows="3"
              value={content.amenities.subtitle}
              onChange={(event) =>
                onChange(["amenities", "subtitle"], event.target.value)
              }
            />
          </label>
          {content.amenities.items.map((item, index) => (
            <div className="admin-inline" key={`amenity-${index}`}>
              <label>
                Title
                <input
                  value={item.title}
                  onChange={(event) =>
                    onChange(
                      ["amenities", "items", index, "title"],
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Description
                <input
                  value={item.description}
                  onChange={(event) =>
                    onChange(
                      ["amenities", "items", index, "description"],
                      event.target.value,
                    )
                  }
                />
              </label>
            </div>
          ))}
        </section>

        <section className="admin-block">
          <h3>Explore Buildings</h3>
          <label>
            Title
            <input
              value={content.explore.title}
              onChange={(event) =>
                onChange(["explore", "title"], event.target.value)
              }
            />
          </label>
          {content.explore.cards.map((item, index) => (
            <div className="admin-inline" key={`explore-${index}`}>
              <label>
                Title
                <input
                  value={item.title}
                  onChange={(event) =>
                    onChange(
                      ["explore", "cards", index, "title"],
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Subtitle
                <input
                  value={item.subtitle}
                  onChange={(event) =>
                    onChange(
                      ["explore", "cards", index, "subtitle"],
                      event.target.value,
                    )
                  }
                />
              </label>
            </div>
          ))}
        </section>

        <section className="admin-block">
          <h3>Floor Plans</h3>
          <label>
            Title
            <input
              value={content.floorPlans.title}
              onChange={(event) =>
                onChange(["floorPlans", "title"], event.target.value)
              }
            />
          </label>
          <label>
            Tabs (comma separated)
            <input
              value={content.floorPlans.tabs.join(", ")}
              onChange={(event) =>
                onChange(
                  ["floorPlans", "tabs"],
                  event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                )
              }
            />
          </label>
          <label>
            Details
            <input
              value={content.floorPlans.details}
              onChange={(event) =>
                onChange(["floorPlans", "details"], event.target.value)
              }
            />
          </label>
          <label>
            CTA
            <input
              value={content.floorPlans.cta}
              onChange={(event) =>
                onChange(["floorPlans", "cta"], event.target.value)
              }
            />
          </label>
        </section>

        <section className="admin-block">
          <h3>About Developer</h3>
          <label>
            Title
            <input
              value={content.developer.title}
              onChange={(event) =>
                onChange(["developer", "title"], event.target.value)
              }
            />
          </label>
          <label>
            Body
            <textarea
              rows="4"
              value={content.developer.body}
              onChange={(event) =>
                onChange(["developer", "body"], event.target.value)
              }
            />
          </label>
          {content.developer.stats.map((item, index) => (
            <div className="admin-inline" key={`stat-${index}`}>
              <label>
                Label
                <input
                  value={item.label}
                  onChange={(event) =>
                    onChange(
                      ["developer", "stats", index, "label"],
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Value
                <input
                  value={item.value}
                  onChange={(event) =>
                    onChange(
                      ["developer", "stats", index, "value"],
                      event.target.value,
                    )
                  }
                />
              </label>
            </div>
          ))}
        </section>

        <section className="admin-block">
          <h3>Construction Updates</h3>
          <label>
            Title
            <input
              value={content.updates.title}
              onChange={(event) =>
                onChange(["updates", "title"], event.target.value)
              }
            />
          </label>
          {content.updates.cards.map((item, index) => (
            <div className="admin-inline" key={`update-${index}`}>
              <label>
                Card title
                <input
                  value={item.title}
                  onChange={(event) =>
                    onChange(
                      ["updates", "cards", index, "title"],
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Label
                <input
                  value={item.status}
                  onChange={(event) =>
                    onChange(
                      ["updates", "cards", index, "status"],
                      event.target.value,
                    )
                  }
                />
              </label>
            </div>
          ))}
        </section>

        <section className="admin-block">
          <h3>FAQs</h3>
          <label>
            Title
            <input
              value={content.faqs.title}
              onChange={(event) => onChange(["faqs", "title"], event.target.value)}
            />
          </label>
          {content.faqs.items.map((item, index) => (
            <div className="admin-inline" key={`faq-${index}`}>
              <label>
                Question
                <input
                  value={item.question}
                  onChange={(event) =>
                    onChange(
                      ["faqs", "items", index, "question"],
                      event.target.value,
                    )
                  }
                />
              </label>
              <label>
                Answer
                <input
                  value={item.answer}
                  onChange={(event) =>
                    onChange(
                      ["faqs", "items", index, "answer"],
                      event.target.value,
                    )
                  }
                />
              </label>
            </div>
          ))}
        </section>

        <section className="admin-block">
          <h3>Footer</h3>
          <label>
            Disclaimer
            <input
              value={content.footer.note}
              onChange={(event) =>
                onChange(["footer", "note"], event.target.value)
              }
            />
          </label>
          <label>
            Phone
            <input
              value={content.footer.phone}
              onChange={(event) =>
                onChange(["footer", "phone"], event.target.value)
              }
            />
          </label>
          <label>
            Email
            <input
              value={content.footer.email}
              onChange={(event) =>
                onChange(["footer", "email"], event.target.value)
              }
            />
          </label>
          <label>
            Address
            <input
              value={content.footer.address}
              onChange={(event) =>
                onChange(["footer", "address"], event.target.value)
              }
            />
          </label>
        </section>
      </div>

      {status && <p className="admin-status">{status}</p>}
    </div>
  );
};

export default AdminPanel;
